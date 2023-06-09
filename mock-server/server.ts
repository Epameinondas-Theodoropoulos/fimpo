/* eslint-disable @typescript-eslint/naming-convention */
import jsonServer from 'json-server';
import { delay as delayMiddleware } from './middlewares/delay';
import mockData from './resource/endPoints';
import { Router } from 'express';
import { AuthResource } from './resource/AuthResource';
import { SharedResource } from './resource/SharedResource';


const server = jsonServer.create();
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(delayMiddleware);
const router: Router = jsonServer.router(mockData);

// We use this one to bundle with JSON-SERVER
server.use(jsonServer.bodyParser);

server.use(
  jsonServer.rewriter(
    {
      '/rest/api/*': '/$1',
    }
  )
);

AuthResource.endPoints((server));
SharedResource.endPoints((server));

server.use(router);

const pousMockServerPort = 5000;

server.listen(pousMockServerPort, () => {
  console.log('JSON Server is running Open the browser at http://localhost:' + pousMockServerPort);
});


// import WebSocket, { WebSocketServer } from 'ws';

// const wss = new WebSocketServer({ port: 8081 });

// wss.on('connection', ws => {
//   // onConnection(ws);
//   console.log('WebSocket connection estabilished: ', ws);
//   ws.on('message', message => {
//     // onMessage(message, ws);
//     console.log('WebSocket message: ', message)
//   });
//   ws.on('error', error => {
//     // OnError(error);
//     console.log('WebSocket error: ', error)
//   });
//    ws.on('close', ws=> {
//     // onClose();
//     console.log('WebSocket close')
// })
// });
