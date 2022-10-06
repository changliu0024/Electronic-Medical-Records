import { Component } from '@angular/core';
import { Developer } from 'src/app/shared/models/developer.model';
import { developers } from './about-us-page.metadata';

@Component({
  selector: 'app-about-us-page',
  templateUrl: './about-us-page.component.html',
  styleUrls: ['./about-us-page.component.scss'],
})
export class AboutUsPageComponent {
  developers: Developer[] = developers;
  bannerImageName = '../../../assets/images/EHR_students_photo_2022-04-06.jpg';
  gridColumns = 3;

  constructor() {
    const aboutus = 3;
  }
}
