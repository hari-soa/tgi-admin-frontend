import { callOperation, setAuthToken } from "./api";
import { DEMO_TOKEN, isDemoCredentials } from "../demo/demoConfig";
import { DEMO_ADMIN } from "../demo/demoPeople";

const loginDemoUser = () => {
  setAuthToken(DEMO_TOKEN);
  return { token: DEMO_TOKEN, user: DEMO_ADMIN, redirectUrl: "/dashboard" };
};

export const loginUser = async (email, matricule) => {
  if (isDemoCredentials(email, matricule)) {
    return loginDemoUser();
  }

  const loginResult = await callOperation("login", {
    body: { email, matricule },
  });

  setAuthToken(loginResult.token);
  return loginResult;
};

export const getCurrentUserProfile = async () => {
  const data = await callOperation("getAuthenticatedUser");
  return data.user;
};

export const logoutUser = () => {
  setAuthToken(null);
};
