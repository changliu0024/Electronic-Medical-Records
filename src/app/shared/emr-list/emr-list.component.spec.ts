import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CalendarModule } from 'primeng/calendar';
import { CheckboxModule } from 'primeng/checkbox';
import { DropdownModule } from 'primeng/dropdown';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { EmrListComponent } from './emr-list.component';

describe('EmrListComponent', () => {
  let component: EmrListComponent;
  let fixture: ComponentFixture<EmrListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmrListComponent],
      imports: [
        InputTextModule,
        InputTextareaModule,
        InputNumberModule,
        DropdownModule,
        CalendarModule,
        CheckboxModule,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EmrListComponent);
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
