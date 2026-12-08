export type BookingRoom = 'R301' | 'R302' | 'R401' | 'R402';

export type Booking = {
  id: number;
  room: BookingRoom;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  {
    id: 1,
    room: 'R301',
    bookedBy: 'Ananda',
    date: '2025-03-10',
    startHour: 9,
    hours: 2,
  },
  {
    id: 2,
    room: 'R302',
    bookedBy: 'Kanya',
    date: '2025-03-10',
    startHour: 13,
    hours: 1,
  },
  {
    id: 3,
    room: 'R401',
    bookedBy: 'Somchai',
    date: '2025-03-11',
    startHour: 10,
    hours: 3,
  },
  {
    id: 4,
    room: 'R402',
    bookedBy: 'Pimchanok',
    date: '2025-03-11',
    startHour: 14,
    hours: 2,
  },
  {
    id: 5,
    room: 'R301',
    bookedBy: 'Narin',
    date: '2025-03-12',
    startHour: 8,
    hours: 1,
  },
  {
    id: 6,
    room: 'R302',
    bookedBy: 'Sudarat',
    date: '2025-03-12',
    startHour: 15,
    hours: 2,
  },
  {
    id: 7,
    room: 'R401',
    bookedBy: 'Thana',
    date: '2025-03-13',
    startHour: 11,
    hours: 1,
  },
  {
    id: 8,
    room: 'R402',
    bookedBy: 'Woranuch',
    date: '2025-03-13',
    startHour: 16,
    hours: 2,
  },
  {
    id: 9,
    room: 'R301',
    bookedBy: 'Krit',
    date: '2025-03-14',
    startHour: 10,
    hours: 4,
  },
  {
    id: 10,
    room: 'R302',
    bookedBy: 'Mali',
    date: '2025-03-14',
    startHour: 12,
    hours: 1,
  },
];
