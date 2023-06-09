import { Component, ElementRef, Input } from '@angular/core';
import { BlockableUI } from 'primeng/api';

@Component({
  selector: 'block-div',
  templateUrl: './block-div.component.html',
  styleUrls: ['./block-div.component.scss']
})
export class BlockDivComponent implements BlockableUI {

  @Input() style: any;
  @Input() class: any;

  constructor(private el: ElementRef) { }

  // block(): void {
  //   this.el.nativeElement.style.pointerEvents = 'none';
  // }

  // unblock(): void {
  //   this.el.nativeElement.style.pointerEvents = 'auto';
  // }

  getBlockableElement(): HTMLElement {
    return this.el.nativeElement.children[0];
  }

}
