import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AffecterElementComponent } from './affecter-element.component';

describe('AffecterElementComponent', () => {
  let component: AffecterElementComponent;
  let fixture: ComponentFixture<AffecterElementComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AffecterElementComponent]
    });
    fixture = TestBed.createComponent(AffecterElementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
