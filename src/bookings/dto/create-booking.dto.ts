import type { BookingRoom } from '../data/bookings.data.js';

export type CreateBookingDto = {
  room: BookingRoom;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};
