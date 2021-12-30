import { Timestamp } from "firebase/firestore";

export class Assessment {
  dateCreated: Timestamp;
  urineColor: string;
  urineCharacteristics: string[];
  urinaryPattern: string;

  constructor(urineColor?: string, urineCharacteristics?: [string], urinaryPattern?: string) {
    this.dateCreated = Timestamp.fromDate(new Date());
    this.urineColor = urineColor ? urineColor : "";
    this.urineCharacteristics = urineCharacteristics ? urineCharacteristics : [];
    this.urinaryPattern = urinaryPattern ? urinaryPattern : "";
  }
}