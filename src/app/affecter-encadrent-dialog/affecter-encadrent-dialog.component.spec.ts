import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AffecterEncadrentDialogComponent } from './affecter-encadrent-dialog.component';

describe('AffecterEncadrentDialogComponent', () => {
  let component: AffecterEncadrentDialogComponent;
  let fixture: ComponentFixture<AffecterEncadrentDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AffecterEncadrentDialogComponent]
    });
    fixture = TestBed.createComponent(AffecterEncadrentDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
