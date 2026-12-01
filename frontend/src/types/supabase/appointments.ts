export type AppointmentStatus = "CONFIRMED" | "DENIED" | "PENDING";

export type Appointment = {
  id: number;
  created_at: string;
  status: AppointmentStatus;
  age: number;
  parent_firstname: string;
  parent_lastname: string;
  parent_email: string;
  parent_phone: string;
  date: string;
  time: string;
};
