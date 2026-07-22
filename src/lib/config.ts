export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
export const IMGBB_API_KEY = "ac826e7bcec5bee926543e70d0dfc5a3";
export const STRIPE_PUBLISHABLE_KEY =
  "pk_test_51QeXStRrLBAj3OeYk8IQHUHvk1SStVzPPWZ5RNGAGj1qYAkFNpQ4DgDM9yQq3CfsiOd9ddZn7cDNsxP7eJLnK0yX00ICF82YrR";

export const COLORS = {
  primary: "#7c3aed",
  secondary: "#0d9488",
  accent: "#d97706",
  dark: "#0f172a",
  light: "#f8fafc",
};

export const ROLES = {
  ADMIN: "admin",
  CREATOR: "creator",
  ATTENDEE: "attendee",
} as const;
