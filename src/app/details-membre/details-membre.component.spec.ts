import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsMembreComponent } from './details-membre.component';

describe('DetailsMembreComponent', () => {
  let component: DetailsMembreComponent;
  let fixture: ComponentFixture<DetailsMembreComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DetailsMembreComponent]
    });
    fixture = TestBed.createComponent(DetailsMembreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
