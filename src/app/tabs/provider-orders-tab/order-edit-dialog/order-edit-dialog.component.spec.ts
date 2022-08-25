import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarAdminDialogComponent } from './mar-admin-dialog.component';

describe('MarAdminDialogComponent', () => {
  let component: MarAdminDialogComponent;
  let fixture: ComponentFixture<MarAdminDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MarAdminDialogComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MarAdminDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
