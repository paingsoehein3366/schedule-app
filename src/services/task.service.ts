import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";

import { auth, db } from "../firebase/config";

export const createTask = async (
  title: string,
  date: string,
  time: string,
  priority: string,
  reminder: boolean,
  status: string,
) => {
  const user = auth.currentUser;

  if (!user) throw new Error("User not logged in");

  await addDoc(collection(db, "tasks"), {
    uid: user.uid,
    title,
    date,
    time,
    priority,
    reminder,
    status,
    createdAt: new Date(),
  });
};

export const getTasksByDate = async (date: string) => {
  const user = auth.currentUser;

  if (!user) return [];

  const q = query(
    collection(db, "tasks"),
    where("uid", "==", user.uid),
    where("date", "==", date),
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const completeTask = async (id: string) => {
  await updateDoc(doc(db, "tasks", id), {
    status: "COMPLETED",
  });
};

export const deleteTask = async (id: string) => {
  await deleteDoc(doc(db, "tasks", id));
};

export const updateTask = async (
  id: string,
  title: string,
  date: string,
  time: string,
) => {
  await updateDoc(doc(db, "tasks", id), {
    title,
    time,
    date,
  });
};
export const getCompletedTasks = async () => {
  const user = auth.currentUser;

  if (!user) return [];

  const q = query(
    collection(db, "tasks"),
    where("uid", "==", user.uid),
    where("status", "==", "COMPLETED"),
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};
