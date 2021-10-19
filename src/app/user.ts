export class User {
    constructor(
        public uid: string,
        public firstName: string,
        public lastName: string,
        public universityID: number,
        public role: string,
        public middleName?: string
    ) {}
}