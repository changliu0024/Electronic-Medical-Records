import { Component, Input, OnInit } from '@angular/core';
import { AboutService } from 'src/app/services/about.service';
import { PageComponent } from 'src/app/shared/page.component';
import { DeveloperProfile } from 'src/app/types/dev-profile.type';
import { getStorage, ref, getDownloadURL } from "firebase/storage";
import { aboutUsPicturesPath } from 'src/app/global';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss']
})
export class AboutUsComponent implements OnInit {
  developers: DeveloperProfile[] = [];
  bannerImageName: string = "../../../assets/images/EHR_students_photo_2022-04-06.jpg";

  constructor(private aboutService: AboutService) { }
  
  gridColumns = 3;
  
  ngOnInit(): void {
    this.getDevelopers();
  }

  /**
   *
   * Gets all objects from the "developers" collection in Firestore and converts
   * them into DeveloperProfile objects.
   */
  getDevelopers(): void {
    this.aboutService.getDevelopers().subscribe(actionArray => {
      this.developers = actionArray.map(item => {
        let dev = new DeveloperProfile();
        let obj = { id: item.payload.doc.id, ...item.payload.doc.data() as object };
        Object.assign(dev, obj)
        // Get profile picture
        const storage = getStorage();
        // Retrieve url from the specified path
        getDownloadURL(ref(storage, `${aboutUsPicturesPath}/${dev.imageName}`))
          // If file exists set imageURL to returned url
          .then((url) => {
            dev.imageURL = url;
          })
          .catch((error) => {
            console.error("Error in loading profile picture:", error);
          });
        return dev;
      })
    }
    )
  }
}
