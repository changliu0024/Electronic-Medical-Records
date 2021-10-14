import * as internal from "stream";

// TODO: Complete User interface after coming up with the schema
export interface User {
    uid: string;
    email: string;
    level: number; // permission level
}