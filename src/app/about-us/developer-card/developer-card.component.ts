import { Component, Input, OnInit } from '@angular/core';
import { Developer } from 'src/app/shared/models/developer.model';

@Component({
  selector: 'app-developer-card',
  templateUrl: './developer-card.component.html',
  styleUrls: ['./developer-card.component.scss'],
})
export class DeveloperCardComponent implements OnInit {
  @Input() developer!: Developer;

  constructor() {}

  ngOnInit(): void {}
}
