import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  User,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { auth } from "../firebase/config";

export const register = async (
  email: string,
  password: string,
  fullName: string,
) => {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password,
  );

  await updateProfile(userCredential.user, {
    displayName: fullName,
  });

  await AsyncStorage.setItem(
    "user",
    JSON.stringify({
      uid: userCredential.user.uid,
      email: userCredential.user.email,
      displayName: fullName,
    }),
  );

  return userCredential;
};

export const login = async (email: string, password: string) => {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password,
  );

  await AsyncStorage.setItem(
    "user",
    JSON.stringify({
      uid: userCredential.user.uid,
      email: userCredential.user.email,
      displayName: userCredential.user.displayName,
    }),
  );

  return userCredential;
};

export const logout = async () => {
  await AsyncStorage.removeItem("user");

  return await signOut(auth);
};

export const updateUserProfile = async (user: User, fullName: string) => {
  await updateProfile(user, {
    displayName: fullName,
  });

  await AsyncStorage.setItem(
    "user",
    JSON.stringify({
      uid: user.uid,
      email: user.email,
      displayName: fullName,
    }),
  );
};
