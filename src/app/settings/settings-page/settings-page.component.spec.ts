import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MenuModule } from 'primeng/menu';
import { take } from 'rxjs/operators';
import { AuthService } from 'src/app/shared/services/auth.service';
import { MockAuthService } from 'src/testing/mock-services/auth.service';

import { SettingsPageComponent } from './settings-page.component';

describe('SettingsPageComponent', () => {
  let component: SettingsPageComponent;
  let fixture: ComponentFixture<SettingsPageComponent>;
  let authService: AuthService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SettingsPageComponent],
      imports: [MenuModule],
      providers: [{ provide: AuthService, useValue: MockAuthService }],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SettingsPageComponent);
    component = fixture.componentInstance;
    authService = TestBed.inject(AuthService);

    fixture.detectChanges();
  });

  it('should create', () => {
    authService.loggedIn$.pipe(take(1)).subscribe(() => expect(component).toBeTruthy());
  });
});
