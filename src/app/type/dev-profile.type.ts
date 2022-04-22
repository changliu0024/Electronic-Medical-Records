/**
 * Developer class
 *
 * Used to represent a developer on this Calvin EMR Team. 
 * Contains methods that help programmer interface with 
 * Developer object.
 */

import { Timestamp } from 'firebase/firestore';

export class DeveloperProfile{
    isStudent: boolean;
    firstName: string;
    lastName: string;
    imageName: string;
    imageURL: string;

    degreeFirst: string;
    degreeSecond: string;
    majorFirst: string;
    majorSecond: string;
    minors: string;
    
    graduation: Timestamp;
    linkedIn: string;

    hobby: string;
    
    constructor(){
        this.isStudent = true;
        this.firstName = "";
        this.lastName = "";

        this.imageName = "";
        this.imageURL = "";

        this.degreeFirst = "";
        this.degreeSecond = "";
        this.majorFirst = "";
        this.majorSecond = "";
        this.minors = "";
        
        this.graduation = Timestamp.fromDate(new Date());
        this.linkedIn = "";

        this.hobby = "";
    }
}