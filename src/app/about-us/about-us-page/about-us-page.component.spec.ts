import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { mockDeveloperData } from 'src/testing/mock-data/developers';
import { DeveloperCardComponent } from '../developer-card/developer-card.component';
import { AboutUsPageComponent } from './about-us-page.component';

describe('AboutUsComponent', () => {
  let component: AboutUsPageComponent;
  let fixture: ComponentFixture<AboutUsPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AboutUsPageComponent, DeveloperCardComponent],
      imports: [ButtonModule, CardModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AboutUsPageComponent);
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

  it('should display a card for each developer', () => {
    const numCards = fixture.debugElement.queryAll(By.directive(DeveloperCardComponent)).length;
    expect(numCards).toBe(mockDeveloperData.length);
  });
});
