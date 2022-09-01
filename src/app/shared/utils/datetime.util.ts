import { HOUR24_TIME_CONFIG } from '../../global';

/**
 * Does not support adding more than 24 hours.
 *
 * @param numHours The number of hours to add to the Date object.
 * @param date The JavaScript Date object to modify.
 */
export function addHoursToDate(numHours: number, date: Date): void {
  // const oldTime = date.toLocaleTimeString('en-US', HOUR24_TIME_CONFIG)
  // let newTime = oldTime + numHours * oneHour;
  // console.log(oldTime, newTime);
  // if (newTime - oldTime < 0) {
  //   date.setDate(date.getDate() + 1);
  //   console.log(date);
  // }
  // date.setHours(newTime);
  // console.log(date);
}
