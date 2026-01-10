import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalpubComponent } from './modalpub.component';

describe('ModalpubComponent', () => {
  let component: ModalpubComponent;
  let fixture: ComponentFixture<ModalpubComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ModalpubComponent]
    });
    fixture = TestBed.createComponent(ModalpubComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
