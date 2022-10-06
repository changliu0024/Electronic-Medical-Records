import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PanelModule } from 'primeng/panel';

import { SettingsHelpComponent } from './settings-help.component';

describe('SettingsHelpComponent', () => {
  let component: SettingsHelpComponent;
  let fixture: ComponentFixture<SettingsHelpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SettingsHelpComponent],
      imports: [BrowserAnimationsModule, PanelModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SettingsHelpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
