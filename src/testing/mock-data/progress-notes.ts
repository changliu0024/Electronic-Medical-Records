import { Timestamp } from 'firebase/firestore';
import { ProgressNote } from 'src/app/shared/models/progress-note.model';

export const mockProgressNote = new ProgressNote(
  'note1',
  Timestamp.fromDate(new Date('1/1/2022')),
  'Mock Note Title',
  '<p>This is the content of the mock note!</p>',
  'Doctor Who',
  Timestamp.fromDate(new Date('1/1/2022'))
);
