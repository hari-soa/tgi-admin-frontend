export const DEMO_EMAIL = "demo@gmail.com";
export const DEMO_PASSWORD = "demopass";
export const DEMO_TOKEN = "demo-session";
export const DEMO_READ_ONLY_MESSAGE =
  "Compte de démonstration : les modifications sont désactivées";

export const isDemoCredentials = (email, password) =>
  email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD;
