import { Component, OnInit } from '@angular/core';

/**
 * This component is used primarily for routing. It displays other pages
 * within the StudentsModule based on the URL through the <router-outlet> tag.
 */
@Component({
  selector: 'app-students-home-page',
  template: `<router-outlet></router-outlet>`,
  styles: [],
})
export class StudentsHomePageComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
