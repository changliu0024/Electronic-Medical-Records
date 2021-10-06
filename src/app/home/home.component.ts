import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  // Patient general info
  firstName = "Mary";
  lastName = "Klein";
  middleName = "Nathan";
  codeStatus = "FULL";
  age = 67;
  gender = "Female";
  weight = 198;
  heightFeet = 5;
  heightInches = 4;
  interdiscTeamMembers = [
    {title: "Physician", name: "Anthoy Ruck", status: "M.D."},
    {title: "Endocrinology", name: "Lisa Stark", status: ""},
    {title: "Nephrology", name: "Allyson Zoom", status: ""},
    {title: "Endocrinology", name: "Hospital Staff", status: ""},
  ];
  allergies = [
    "PCN (Hives)",
    "Grass",
    "Cats"
  ];
  medProbs = [
    "Acute Kidney Injury",
    "Urinary Tract Infection"
  ];
}
