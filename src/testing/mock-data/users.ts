import { User } from 'src/app/shared/models/user.model';

export const mockAdminUser = new User('userAdmin123', 'admin@calvin.edu', 'Zac', 'Efron', 'admin');

export const mockStudentUser = new User(
  'userStudent123',
  'student@calvin.edu',
  'Vanessa',
  'Hudgens',
  'student'
);
