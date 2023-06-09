/* eslint-disable @typescript-eslint/naming-convention */
import { AnimationBuilder } from '@angular/animations';
import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CoreService } from '../../../shared/services/core.service';
import { ElectronService } from '../../../core/services';

@Component({
  selector: 'app-first-step',
  templateUrl: './first-step.component.html',
  styleUrls: ['./first-step.component.scss']
})
export class FirstStepComponent {

  inpImg = '';
  inpImgs: string[] = [];
  folderPath = '';
  base64textString!: string;
  imagesPaths: any[] = [];

  constructor(
    private router: Router,
    private coreService: CoreService,
    private animationBuilder: AnimationBuilder,
    private route: ActivatedRoute,
    private electronService: ElectronService
  ) { }


  nextStep(functionality: string): void {
    // if (this.activeIndex === 2) {
    //   return;
    // }
    // this.activeIndex = this.activeIndex + 1;
    this.router.navigate(['second-step'], { relativeTo: this.route, queryParams: { from: functionality } });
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

  selectImageElectronType(): void {
    this.electronService.ipcRenderer?.invoke('file_dialog', 'img_file').then(img_path => {

      if (img_path && img_path !== 'NULL') {
        this.inpImg = img_path;
        console.log('=======inpImg======');
        console.log(this.inpImg);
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

}
