import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { AuthService } from 'src/app/shared/services/auth.service';
import { SharedModule } from 'src/app/shared/shared.module';
import { MockAuthService } from 'src/testing/mock-services/auth.service';
import { provideMockStore } from '@ngrx/store/testing';

import { LoginPageComponent } from './login-page.component';
import { selectLoginPageError } from 'src/app/state/auth/auth.selector';

describe('LoginComponent', () => {
  let component: LoginPageComponent;
  let fixture: ComponentFixture<LoginPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoginPageComponent],
      imports: [
        ReactiveFormsModule,
        CardModule,
        InputTextModule,
        ButtonModule,
        RouterTestingModule,
        SharedModule,
      ],
      providers: [
        { provide: AuthService, useClass: MockAuthService },
        provideMockStore({
          selectors: [
            {
              selector: selectLoginPageError,
              value: null,
            },
          ],
        }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginPageComponent);
    component = fixture.componentInstance;
    component.email.setValue('bruce.willis98@calvin.edu');
    component.password.setValue('yipeekayay');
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
