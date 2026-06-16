export interface Task {
  id: string;
  uid: string;

  title: string;

  date: string; // 2026-06-15

  time: string; // 07:00

  status: "PENDING" | "COMPLETED";

  createdAt?: Date;
}
