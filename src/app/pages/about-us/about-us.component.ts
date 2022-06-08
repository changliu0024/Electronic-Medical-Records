import { Component, OnInit } from '@angular/core';
import { AboutService } from 'src/app/services/about.service';
import { DeveloperProfile } from 'src/app/types/dev-profile.type';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss']
})
export class AboutUsComponent implements OnInit {
  developers: DeveloperProfile[] = [];
  bannerImageName: string = "../../../assets/images/EHR_students_photo_2022-04-06.jpg";

  /**
   * Get all the developers one time from the "developers" Firestore collection.
   * 
   * @param aboutService The service used to get developer information.
   */
  constructor(private aboutService: AboutService) { 
    aboutService.getDevelopers().then((devs: DeveloperProfile[]) => {
      this.developers = devs;
    })
  }
  
  gridColumns = 3;
  
  ngOnInit(): void { }
}
