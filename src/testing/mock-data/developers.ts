import { Timestamp } from 'firebase/firestore';

export const mockDeveloperData = [
  {
    firstName: 'Paul',
    lastName: 'Rudd',
    imageName: 'example_dev.jpeg',
    degreeInfo: [
      {
        content: 'Computer Science',
        label: 'BCS',
      },
      {
        content: 'Underwater Basket Weaving',
        label: 'Minor',
      },
    ],
    graduation: Timestamp.fromDate(new Date('01/01/2022')),
    hobby: 'Basketball and playing guitar',
    hasLinkedIn: true,
    contactLink: 'https://google.com',
  },
];
