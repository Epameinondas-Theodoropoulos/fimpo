/* eslint-disable no-debugger */
/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable @typescript-eslint/member-ordering */
import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ElectronService } from '../../core/services';
import { PyAngularBridgeService } from '../../shared/services/py_angular_bridge.service';
import { StableDiffusionService } from '../../core/services/electron/StableDiffusion.service';
import { StorageService } from '../../shared/services/storage.service';
import { BehaviorSubject } from 'rxjs';
import { MODIFIERS } from './modifiers';
import { CoreService } from '../../shared/services/core.service';
import { MenuItem } from 'primeng/api';
import { trigger, state, style, animate, transition, AnimationBuilder } from '@angular/animations';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  // animations: [
  //   trigger('stepAnimation', [
  //     state('inactive', style({ opacity: 0, })),
  //     state('active', style({ opacity: 1, })),
  //     transition('inactive <=> active', animate('5s ease-in-out'))
  //   ])
  // ]
  // animations: [
  //   trigger('stepAnimation', [
  //     transition('inactive => active', [
  //       style({ opacity: 0, transform: 'translateY(100%)' }),
  //       animate('2000ms ease-in-out', style({ opacity: 1, transform: 'translateY(0)' })),
  //     ]),
  //     transition('active => inactive', [
  //       style({ opacity: 1, transform: 'translateY(0)' }),
  //       animate('2000ms ease-in-out', style({ opacity: 0, transform: 'translateY(100%)' })),
  //     ])
  //   ])
  // ]
  animations: [
    trigger('containerAnimation', [
      transition('inactive => active', [
        style({ opacity: 0, transform: 'translateY(100%)' }),
        animate('2000ms ease-in-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
      transition('active => inactive', [
        style({ opacity: 1, transform: 'translateY(0)' }),
        animate('2000ms ease-in-out', style({ opacity: 0, transform: 'translateY(100%)' })),
      ])
    ])
  ]
})
export class HomeComponent implements OnInit {

  app_state_data: any;
  appState: any;
  inpImg = '';
  inpImgs: string[] = [];
  folderPath = '';
  base64textString!: string;
  imagesPaths: any[] = [];
  steps: MenuItem[] = [];
  activeIndex = 0;
  // @Input() msgSubject: BehaviorSubject<any>;

  constructor(
    private router: Router,
    private electronService: ElectronService,
    private pyAngularBridgeService: PyAngularBridgeService,
    // private stable_diffusion: StableDiffusionService,
    private storage: StorageService,
    private coreService: CoreService,
    private animationBuilder: AnimationBuilder,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    console.log('HomeComponent INIT');
    this.coreService.app_state.subscribe(appState => {
      this.appState = appState;
    });
    this.storage.get('load_data').then(load_data => this.app_state_data = load_data);
    this.steps = [
      {
        label: 'Step 1',
      },
      {
        label: 'Step 2',
      },
      {
        label: 'Step 3',
      },
    ];
  }

  nextStep(): void {
    if (this.activeIndex === 2) {
      return;
    }
    this.activeIndex = this.activeIndex + 1;
    this.router.navigate(['first-step'], { relativeTo: this.route });
  }

  previousStep(): void {
    if (this.activeIndex === 0) {
      return;
    }
    this.activeIndex = this.activeIndex - 1;
  }

  // async func() {
  //   const response = await window.versions.ping();
  //   console.log(response); // prints out 'pong'
  // }

  openDialog(): void {
    // console.log('dialogs: ', dialogs);
    // console.log('win: ', win);
    // dialogs.showOpenDialog(win, {
    //   properties: ['openFile', 'openDirectory']
    // }).then(result => {
    //   console.log(result.canceled);
    //   console.log(result.filePaths);
    // }).catch(err => {
    //   console.log(err);
    // });

  }

  onUpload(event: any): void {
    console.log('Upload event: ', event);
    const files = event.files;
    const file = files[0];

    // this.image.setValue(file);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {

      console.log('base64textString: ', reader.result);
      this.base64textString = reader.result as string;

    };
    reader.onerror = (error) => {
      console.log('Error: ', error);
    };
    // this.electronService.ipcRenderer?.send('set-title', 'A title');
  }

  selectImageElectronType(): void {
    this.electronService.ipcRenderer?.invoke('file_dialog', 'img_file').then(img_path => {

      if (img_path && img_path !== 'NULL') {
        this.inpImg = img_path;
        console.log('=======inpImg======');
        console.log(this.inpImg);
      }
    });
  }

  selectFolderForImage(): void {
    this.electronService.ipcRenderer?.invoke('file_dialog', 'folder').then(folder_path => {
      console.log('=======folder_path======');
      console.log(folder_path);
      if (folder_path && folder_path !== 'NULL') {
        this.folderPath = folder_path;
      }
    });
  }

  selectImagesFolderElectronType(): void {
    this.electronService.ipcRenderer?.invoke('file_dialog', 'folder').then(folder_path => {
      console.log('=======folder_path======');
      console.log(folder_path);
      if (folder_path && folder_path !== 'NULL') {
        this.folderPath = folder_path;
      }
    });
  }

  selectImagesPaths(): void {
    this.electronService.ipcRenderer?.invoke('file_dialog', 'any_files').then((images_paths: string) => {
      console.log('=======images_paths======');
      console.log(images_paths);
      if (images_paths && images_paths !== 'NULL') {
        // const imagesPaths = images_paths.split(';;;');
        this.imagesPaths.push({
          photoPaths: images_paths
        });
      }
    });
  }

  createFolders(): void {
    const fimpoAlgorithm: any = [
      {
        photoPaths: this.imagesPaths
      }
    ];

    this.electronService.ipcRenderer?.invoke('create_individuals_folders',
      { foldersForCreation: this.imagesPaths, mainFolderPath: this.folderPath })
      .then(folder_path => {
        console.log('=======folder_path======');
        console.log(folder_path);
      });
    // this.electronService.ipcRenderer?.invoke('create_one_person_folder',
    //   { numberOfFolders: 3, mainFolderPath: this.folderPath })
    //   .then(folder_path => {
    //     console.log('=======folder_path======');
    //     console.log(folder_path);
    //   });
  }

  // testing(): void {
  //   console.log('--------------------------');
  //   console.log('TESTING');
  //   console.log('--------------------------');
  //   debugger;
  //   this.pyAngularBridgeService.sendToPy('PYTHON starts');
  //   // this.electronService.ipcRenderer.send('set-title', 'A title');
  //   let data: any;
  //   this.electronService.ipcRenderer?.invoke('ping', data).then(reply => {
  //     debugger;
  //     console.log('I got this reply: ', reply);
  //   });


  // }

  checkForUpdates(): void {
    //method to check for updates for the app.
    // eslint-disable-next-line max-len
    // That means that checks a url like this -> updates_url = "https://checkupdates.diffusionbee.com/check_diffusionbee_updates?user_id="+user_id;
    // and returns a response if an update exists.
  }


  img_w = 512;
  img_h = 512;
  dif_steps = 25;
  guidence_scale = 7.5;
  is_adv_options = false;
  seed = '';
  prompt = 'Generate an image that show a villa in greek island that has a pool and is near a clif.';
  num_imgs = 1;
  batch_size = 1;
  generated_images: any[] = [];
  backend_error = '';
  done_percentage = -1;
  is_stopping = false;
  use_soft_seed = 'No';
  modifiers = MODIFIERS;
  is_negative_prompt_avail = false;
  negative_prompt = '';
  selected_model = 'Default';
  selected_sampler = 'ddim';

  // generateFromPrompt(): void {
  //   let seed = 0;
  //   if (this.seed) {
  //     seed = Number(this.seed);
  //   }
  //   else {
  //     seed = Math.floor(Math.random() * 100000);
  //   }

  //   // this.computed_seed = seed;


  //   const params: any = {
  //     prompt: this.prompt,
  //     W: Number(this.img_w),
  //     H: Number(this.img_h),
  //     seed,
  //     scale: this.guidence_scale,
  //     ddim_steps: this.dif_steps,
  //     num_imgs: this.num_imgs,
  //     batch_size: this.batch_size,
  //     scheduler: this.selected_sampler,
  //   };

  //   if (this.selected_model && this.selected_model !== 'Default' && this.app_state_data.custom_models[this.selected_model]) {
  //     params.model_id = -1;
  //     params.custom_model_path = this.app_state_data.custom_models[this.selected_model].path;
  //   }

  //   if (this.is_negative_prompt_avail) {
  //     params.negative_prompt = this.negative_prompt;
  //   }
  //   if (this.use_soft_seed === 'Yes') {
  //     params.soft_seed = 1;
  //   }


  //   if (this.prompt.trim() === '') {
  //     // Vue.$toast.default('You need to enter a prompt to generate an image')
  //     return;
  //   }


  //   this.backend_error = '';
  //   // Vue.set(this, 'generated_images', []);
  //   this.done_percentage = -1;



  //   // const callbacks = {
  //   //   on_img: (img_path) => {
  //   //     debugger;
  //   //     this.storage.get('load_data').then(load_data => {
  //   //       debugger;
  //   //       that.generated_images.push(img_path);

  //   //       if (!(that.app_state_data.history[history_key])) {
  //   //         const p: any = {
  //   //           prompt: this.prompt, seed, img_w: that.img_w, img_h: that.img_h, key: history_key, imgs: [],
  //   //           guidence_scale: that.guidence_scale, dif_steps: that.dif_steps, use_soft_seed: that.use_soft_seed,
  //   //           selected_sampler: that.selected_sampler
  //   //         };
  //   //         if (that.stable_diffusion.model_version) { p.model_version = that.stable_diffusion.model_version; }
  //   //         if (that.is_negative_prompt_avail) {
  //   //           p.negative_prompt = that.negative_prompt;
  //   //           // Vue.set(that.app_state_data.history, history_key, p);
  //   //         }
  //   //       }

  //   //       that.app_state_data.history[history_key].imgs.push(img_path);

  //   //       console.log(that.app_state_data.history);
  //   //       this.storage.set('load_data', this.app_state_data);
  //   //     });
  //   //   },
  //   //   on_progress: (p) => {
  //   //     that.done_percentage = p;
  //   //   },
  //   //   on_err: (err) => {
  //   //     that.backend_error = err;
  //   //   },
  //   // };

  //   this.is_stopping = false;

  //   this.storage.set('load_data', this.app_state_data);
  //   if (this.stable_diffusion) {
  //     this.stable_diffusion.text_to_img(params, this.callbacks.bind(this, seed), 'txt2img');
  //   }
  // }

  // callbacks(seed: number) {
  //   const history_key = Math.random();
  //   debugger;
  //   return {
  //     on_img: (img_path: any) => {
  //       debugger;
  //       this.storage.get('load_data').then(load_data => {
  //         debugger;
  //         this.app_state_data = load_data;

  //         this.generated_images.push(img_path);
  //         debugger;
  //         if (!(this.app_state_data.history[history_key])) {
  //           const p: any = {
  //             prompt: this.prompt, seed, img_w: this.img_w, img_h: this.img_h, key: history_key, imgs: [],
  //             guidence_scale: this.guidence_scale, dif_steps: this.dif_steps, use_soft_seed: this.use_soft_seed,
  //             selected_sampler: this.selected_sampler
  //           };
  //           if (this.stable_diffusion.model_version) { p.model_version = this.stable_diffusion.model_version; }
  //           if (this.is_negative_prompt_avail) {
  //             p.negative_prompt = this.negative_prompt;
  //             // Vue.set(that.app_state_data.history, history_key, p);
  //           }
  //         }

  //         this.app_state_data.history[history_key].imgs.push(img_path);

  //         console.log(this.app_state_data.history);
  //         this.storage.set('load_data', this.app_state_data);
  //       });
  //     },
  //     on_progress: (p: any) => {
  //       this.done_percentage = p;
  //     },
  //     on_err: (err: any) => {
  //       this.backend_error = err;
  //     },
  //   };
  // }

}
