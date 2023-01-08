import { Timestamp } from 'firebase/firestore';
import { Note } from 'src/app/shared/models/note.model';

export const mockProgressNote = new Note(
  'note1',
  Timestamp.fromDate(new Date('1/1/2022')),
  'Mock Note Title',
  '<p>This is the content of the mock note!</p>',
  'Doctor Who',
  Timestamp.fromDate(new Date('1/1/2022'))
);
