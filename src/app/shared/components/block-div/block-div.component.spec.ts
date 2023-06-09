import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlockDivComponent } from './block-div.component';

describe('BlockDivComponent', () => {
  let component: BlockDivComponent;
  let fixture: ComponentFixture<BlockDivComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BlockDivComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BlockDivComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
