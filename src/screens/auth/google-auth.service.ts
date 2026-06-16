import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";

import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import { auth } from "../../firebase/config";

WebBrowser.maybeCompleteAuthSession();

export const useGoogleAuth = () => {
  const [request, response, promptAsync] = Google.useAuthRequest({
    clientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
  });

  const signIn = async () => {
    const result = await promptAsync();

    if (result.type !== "success") {
      return;
    }

    const { id_token } = result.params;

    const credential = GoogleAuthProvider.credential(id_token);

    await signInWithCredential(auth, credential);
  };

  return {
    request,
    signIn,
  };
};
