import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModaloutilComponent } from './modaloutil.component';

describe('ModaloutilComponent', () => {
  let component: ModaloutilComponent;
  let fixture: ComponentFixture<ModaloutilComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModaloutilComponent]
    });
    fixture = TestBed.createComponent(ModaloutilComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
