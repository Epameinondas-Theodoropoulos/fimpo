import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';


export interface IRequestOptions {
  headers?: HttpHeaders;
  observe?: 'body';
  params?: HttpParams;
  reportProgress?: boolean;
  responseType?: 'json';
  withCredentials?: boolean;
  body?: any;
}

@Injectable({ providedIn: 'root' })
export class ApplicationHttpClient {

  private api = environment.domain;
  // private api = environment.localBackend;

  // Extending the HttpClient through the Angular DI.
  public constructor(public http: HttpClient) {
  }

  /**
   * GET request
   * @param endPoint it doesn't need / in front of the end point
   * @param options options of the request like headers, body, etc.
   * @param api use if there is needed to send request to different back-end than the default one.
   * @returns
   */
  public get<T>(endPoint: string, options?: IRequestOptions): Observable<T> {
    return this.http.get<T>(this.api + endPoint, options);
  }

  /**
   * POST request
   * @param endPoint end point of the api
   * @param params body of the request.
   * @param options options of the request like headers, body, etc.
   * @returns
   */
  public post<T>(endPoint: string, params: object, options?: IRequestOptions): Observable<T> {
    return this.http.post<T>(this.api + endPoint, params, options);
  }

  public post2<T>(endPoint: string, params: object, options?: IRequestOptions): Observable<T> {
    return this.http.post<T>(endPoint, params, options);
  }

  /**
   * PUT request
   * @param endPoint end point of the api
   * @param params body of the request.
   * @param options options of the request like headers, body, etc.
   * @returns
   */
  public put<T>(endPoint: string, params: object, options?: IRequestOptions): Observable<T> {
    return this.http.put<T>(this.api + endPoint, params, options);
  }

  /**
   * DELETE request
   * @param endPoint end point of the api
   * @param options options of the request like headers, body, etc.
   * @returns
   */
  public delete<T>(endPoint: string, options?: IRequestOptions): Observable<T> {
    return this.http.delete<T>(this.api + endPoint, options);
  }

  public deleteWithParams<T>(endPoint: string, params: object): Observable<T> {
    return this.http.request<T>('delete', this.api + endPoint, { body: params });
  }

  // public transformParams(object: Object): HttpParams {
  //     let params = new HttpParams();
  //     Object.entries(object).forEach(([key, value]: [keyof Object, any]) => {
  //         params = params.append(key, object[key])
  //     });
  //     return params;
  // }

  // public transformParams<T>(object: T): HttpParams {
  //   let params = new HttpParams();
  //   Object.keys(object).forEach((key: keyof T) => {
  //       params = params.append(key, object[key])
  //   });
  //   return params;
  // }

  // public transformParams<T>(object: T): HttpParams {
  //   let params = new HttpParams();
  //   Object.entries(object).forEach(([key, value]: [keyof T, any]) => {
  //       params = params.append(key, value);
  //   });
  //   return params;
  // }

  public transformParams<T extends { [key: string]: any }>(object: T): HttpParams {
    let params = new HttpParams();
    Object.entries(object as { [key: string]: any }).forEach(([key, value]) => {
      params = params.append(key, value);
    });
    return params;
  }
}
