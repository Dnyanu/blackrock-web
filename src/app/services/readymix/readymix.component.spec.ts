import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReadymixComponent } from './readymix.component';

describe('ReadymixComponent', () => {
  let component: ReadymixComponent;
  let fixture: ComponentFixture<ReadymixComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReadymixComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReadymixComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
