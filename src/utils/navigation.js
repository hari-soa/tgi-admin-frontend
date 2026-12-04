const ADMIN_NAVIGATION_ITEMS = [
  { tab: "dashboard", label: "Dashboard", icon: "dashboard" },
  { tab: "students", label: "Liste des étudiants", icon: "users" },
  { tab: "staff", label: "Liste du personnel", icon: "staff" },
  { tab: "attendance", label: "Pointage Professeurs", icon: "attendance" },
  { tab: "announcements", label: "Annonces", icon: "announcements" },
  { tab: "profile", label: "Mon profil", icon: "profile" },
];

const SECRETARY_NAVIGATION_ITEMS = [
  { tab: "dashboard", label: "Dashboard", icon: "dashboard" },
  { tab: "grade-sessions", label: "Gestion des Notes", icon: "grades" },
  { tab: "staff", label: "Liste du personnel", icon: "staff" },
  { tab: "profile", label: "Mon profil", icon: "profile" },
];

const STUDENT_NAVIGATION_ITEMS = [
  { tab: "home", label: "Accueil", icon: "dashboard" },
  { tab: "grades", label: "Notes & Bulletins", icon: "grades" },
  { tab: "history", label: "Historique & Remarques", icon: "attendance" },
  { tab: "staff", label: "Liste du personnel", icon: "staff" },
  { tab: "announcements", label: "Annonces", icon: "announcements" },
  { tab: "profile", label: "Mon profil", icon: "profile" },
];

const NAVIGATION_ITEMS_BY_ROLE = {
  ADMIN: ADMIN_NAVIGATION_ITEMS,
  SECRETARY: SECRETARY_NAVIGATION_ITEMS,
  STUDENT: STUDENT_NAVIGATION_ITEMS,
};

export const getNavigationItems = (role) =>
  NAVIGATION_ITEMS_BY_ROLE[role] || [];
