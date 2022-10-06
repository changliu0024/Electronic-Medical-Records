import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonModule } from 'primeng/button';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { SharedModule } from '../shared.module';

import { LoginDialogComponent } from './login-dialog.component';

@Component({ selector: 'app-password-input', template: '' })
class PasswordInputStubComponent {}

describe('LoginDialogComponent', () => {
  let component: LoginDialogComponent;
  let fixture: ComponentFixture<LoginDialogComponent>;
  const dynamicDialogRefStub: Partial<DynamicDialogRef> = {
    close() {},
  };
  const dynamicDialogConfigStub: Partial<DynamicDialogConfig> = {
    data: {
      prompt: 'Enter your password to verify identity',
      cancelButtonLabel: 'Cancel',
      verifyButtonLabel: 'Ok',
    },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoginDialogComponent, PasswordInputStubComponent],
      imports: [SharedModule, ButtonModule],
      providers: [
        { provide: DynamicDialogRef, useValue: dynamicDialogRefStub },
        { provide: DynamicDialogConfig, useValue: dynamicDialogConfigStub },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    fixture.destroy();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
