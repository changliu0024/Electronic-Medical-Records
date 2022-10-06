import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { Developer } from 'src/app/shared/models/developer.model';
import { mockDeveloperData } from 'src/testing/mock-data/developers';

import { DeveloperCardComponent } from './developer-card.component';

describe('DeveloperCardComponent', () => {
  let component: DeveloperCardComponent;
  let fixture: ComponentFixture<DeveloperCardComponent>;
  const expectedDeveloper = new Developer(mockDeveloperData[0]);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DeveloperCardComponent],
      imports: [CardModule, ButtonModule],
    }).compileComponents();

    fixture = TestBed.createComponent(DeveloperCardComponent);
    component = fixture.componentInstance;
    component.developer = expectedDeveloper;
    fixture.detectChanges();
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    fixture.destroy();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it("should display the developer's name in the header", () => {
    const cardTitleDe = fixture.debugElement.query(By.css('.p-card-title'));
    const cardTitleEl = cardTitleDe.nativeElement;

    expect(cardTitleEl.textContent).toContain('Paul Rudd');
  });
});
