/**
 * HistoryAndPhysical class
 * 
 * Used to store history and physical information about a patient.
 * This information is displayed in the "history and physical" tab under
 * provider charts.
 */

export class HistoryAndPhysical {
  allergies: string;
  cardiovascular: string;
  chiefComplaint: string;
  contagiousDiseases: string;
  currentMeds: string;
  developmental: string;
  dietHistory: string;
  endocrine: string;
  familyHistory: string;
  gastrointestinal: string;
  genitourinary: string;
  heent: string;
  histOfCurrProb: string;
  impressions: string;
  impressionsDay: string;
  informant: string;
  injuries: string;
  integument: string;
  lymphatic: string;
  musculoskeletal: string;
  neurologic: string;
  otherPastMedHist: string;
  plan: string;
  previousIllnesses: string;
  provSignature: string;
  respiratory: string;
  socialHistory: string;
  surgicalHistory: string;


  constructor() {
    this.allergies = "";
    this.cardiovascular = "";
    this.chiefComplaint = "";
    this.contagiousDiseases = "";
    this.currentMeds = "";
    this.developmental = "";
    this.dietHistory = "";
    this.endocrine = "";
    this.familyHistory = "";
    this.gastrointestinal = "";
    this.genitourinary = "";
    this.heent = "";
    this.histOfCurrProb = "";
    this.impressions = "";
    this.impressionsDay = "";
    this.informant = "";
    this.injuries = "";
    this.integument = "";
    this.lymphatic = "";
    this.musculoskeletal = "";
    this.neurologic = "";
    this.otherPastMedHist = "";
    this.plan = "";
    this.previousIllnesses = "";
    this.provSignature = "";
    this.respiratory = "";
    this.socialHistory = "";
    this.surgicalHistory = "";
  }
}