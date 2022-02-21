import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-patient-history-form',
  templateUrl: './patient-history-form.component.html',
  styleUrls: ['./patient-history-form.component.scss']
})
export class PatientHistoryFormComponent implements OnInit {
  panelOpenState = false;
  current_visit = ["Mother/Patient", "I partied too much",
"I was at a party and then I woke up here", "NKDA", "Not significant"]
  med_history = ["None", "None", "--", "College Student", "None", "None", "--", "None"]
  body_sys = ["Denies any reddened or open areas on skin.",
  "Denies chest pain, discomfort, palpitations. Denies edema or leg pain.",
  "Denies any decrease in appetite, nausea, or vomiting. Denies problems with bowel movements.",
  "Denies any joint pain with movement.",
  "Denies any reddened or open areas on skin.",
  "Denies problems with genitalia.",
  "Complains of headache of LOP 10/10 and \"ringing in her ears\". Denies nasal passages feeling stuffy. Denies any recent change in vision or hearing.",
  "Denies difficulty breathing.",
  "Denies any difficulty urinating.",
  "Complains of headache. States last memory was about midnight last evening when she started playing a drinking game using shots of 190-proof alcohol, and patient recalls drinking 5 shots of the alcohol in a very short time frame, but cannot remember anything after that.",
  "Denies history of diabetes or elevated blood glucose. Denies temperature regulation problems.",
  "Denies tender or swollen lymph nodes."

]
  constructor() { }

  ngOnInit(): void {
  }

}
