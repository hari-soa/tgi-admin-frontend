import { DEMO_EMAIL } from "./demoConfig";

export const DEMO_ACADEMIC_YEAR = "2026-2027";
export const DEMO_ADMIN_ID = "demo-admin";
export const DEMO_SECRETARY_ID = "demo-secretary";
export const DEMO_CLASS_GROUPS = ["SECONDE", "PREMIERE", "TERMINALE"];

const CREATION_DATE = "2026-09-01T07:00:00.000Z";
const FORMER_STUDENT_GRADUATION_YEAR = 2025;
const FORMER_STUDENT_GROUP = "ANCIEN";

const CLASS_LETTERS = {
  SECONDE: "S",
  PREMIERE: "P",
  TERMINALE: "T",
  ANCIEN: "A",
};

const BIRTH_YEAR_BY_CLASS = {
  SECONDE: 2010,
  PREMIERE: 2009,
  TERMINALE: 2008,
  ANCIEN: 2006,
};

const STUDENT_BLUEPRINTS = [
  { classGroup: "SECONDE", lastName: "Rakotoarison", firstName: "Mialy", gender: "FEMALE" },
  { classGroup: "SECONDE", lastName: "Randrianasolo", firstName: "Tahina", gender: "MALE" },
  { classGroup: "SECONDE", lastName: "Rasoamanana", firstName: "Hanitra", gender: "FEMALE" },
  { classGroup: "SECONDE", lastName: "Andriamihaja", firstName: "Fidy", gender: "MALE" },
  { classGroup: "PREMIERE", lastName: "Razafindrakoto", firstName: "Lova", gender: "MALE" },
  { classGroup: "PREMIERE", lastName: "Ravaoarisoa", firstName: "Miora", gender: "FEMALE" },
  { classGroup: "PREMIERE", lastName: "Rabemananjara", firstName: "Toky", gender: "MALE" },
  { classGroup: "PREMIERE", lastName: "Rakotomalala", firstName: "Fanja", gender: "FEMALE" },
  { classGroup: "TERMINALE", lastName: "Andrianjafy", firstName: "Kanto", gender: "MALE" },
  { classGroup: "TERMINALE", lastName: "Rasolofoarimanana", firstName: "Ony", gender: "FEMALE" },
  { classGroup: "TERMINALE", lastName: "Ranaivoson", firstName: "Rija", gender: "MALE" },
  { classGroup: "TERMINALE", lastName: "Ratsimbazafy", firstName: "Safidy", gender: "FEMALE" },
  { classGroup: "ANCIEN", lastName: "Rakotonirina", firstName: "Haja", gender: "MALE" },
];

const TEACHER_BLUEPRINTS = [
  { id: "demo-teacher-1", lastName: "Ravelo", firstName: "Hery", gender: "MALE", homeroomClass: "SECONDE" },
  { id: "demo-teacher-2", lastName: "Rabe", firstName: "Voahangy", gender: "FEMALE", homeroomClass: "PREMIERE" },
  { id: "demo-teacher-3", lastName: "Andrianina", firstName: "Tsiory", gender: "MALE", homeroomClass: "TERMINALE" },
  { id: "demo-teacher-4", lastName: "Razafy", firstName: "Lalaina", gender: "FEMALE", homeroomClass: null },
];

const padTwoDigits = (value) => String(value).padStart(2, "0");

const buildContactNumber = (position) =>
  `+261 34 00 000 ${padTwoDigits(position)}`;

const buildEmail = (firstName, lastName) =>
  `${firstName}.${lastName}@demo.example`.toLowerCase();

const countStudentsBefore = (blueprintIndex, classGroup) =>
  STUDENT_BLUEPRINTS.slice(0, blueprintIndex).filter(
    (blueprint) => blueprint.classGroup === classGroup,
  ).length;

const buildStudent = (blueprint, blueprintIndex) => {
  const rollNumber = countStudentsBefore(blueprintIndex, blueprint.classGroup) + 1;
  const isFormerStudent = blueprint.classGroup === FORMER_STUDENT_GROUP;

  return {
    id: `demo-student-${blueprintIndex + 1}`,
    firstName: blueprint.firstName,
    lastName: blueprint.lastName,
    email: buildEmail(blueprint.firstName, blueprint.lastName),
    contactNumber: buildContactNumber(blueprintIndex + 10),
    profilePictureUrl: null,
    role: "STUDENT",
    matricule: `DEMO-${CLASS_LETTERS[blueprint.classGroup]}0${padTwoDigits(rollNumber)}`,
    gender: blueprint.gender,
    isSuperAdmin: false,
    createdAt: CREATION_DATE,
    classRollNumber: rollNumber,
    classGroup: blueprint.classGroup,
    dateOfBirth: `${BIRTH_YEAR_BY_CLASS[blueprint.classGroup]}-04-15T00:00:00.000Z`,
    address: "Lot 000 Quartier fictif, Antananarivo",
    parentsEmail: `parent.${blueprint.lastName}@demo.example`.toLowerCase(),
    parentsContactNumber: buildContactNumber(blueprintIndex + 30),
    entryYear: 2024,
    graduationYear: isFormerStudent ? FORMER_STUDENT_GRADUATION_YEAR : null,
    comments: null,
    isActive: !isFormerStudent,
  };
};

const buildTeacher = (blueprint, blueprintIndex) => ({
  id: blueprint.id,
  firstName: blueprint.firstName,
  lastName: blueprint.lastName,
  email: buildEmail(blueprint.firstName, blueprint.lastName),
  contactNumber: buildContactNumber(blueprintIndex + 50),
  profilePictureUrl: null,
  role: "TEACHER",
  matricule: `DEMO-PRF${blueprintIndex + 1}`,
  gender: blueprint.gender,
  isSuperAdmin: false,
  createdAt: CREATION_DATE,
  homeroomClass: blueprint.homeroomClass,
});

export const DEMO_ADMIN = {
  id: DEMO_ADMIN_ID,
  firstName: "Demo",
  lastName: "Admin",
  email: DEMO_EMAIL,
  contactNumber: buildContactNumber(0),
  profilePictureUrl: null,
  role: "ADMIN",
  matricule: "DEMO-ADM",
  gender: "MALE",
  isSuperAdmin: false,
  isActive: true,
  createdAt: CREATION_DATE,
};

const DEMO_SECRETARY = {
  id: DEMO_SECRETARY_ID,
  firstName: "Soa",
  lastName: "Randriamampionona",
  email: "soa.randriamampionona@demo.example",
  contactNumber: buildContactNumber(1),
  profilePictureUrl: null,
  role: "SECRETARY",
  matricule: "DEMO-SEC1",
  gender: "FEMALE",
  isSuperAdmin: false,
  createdAt: CREATION_DATE,
  department: "Administration & Scolarité",
};

export const DEMO_TEACHERS = TEACHER_BLUEPRINTS.map(buildTeacher);
export const DEMO_STUDENTS = STUDENT_BLUEPRINTS.map(buildStudent);
export const DEMO_STAFF = [DEMO_ADMIN, DEMO_SECRETARY, ...DEMO_TEACHERS];
export const DEMO_USERS = [...DEMO_STAFF, ...DEMO_STUDENTS];

export const getActiveDemoStudentsOfClass = (classGroup) =>
  DEMO_STUDENTS.filter(
    (student) => student.classGroup === classGroup && student.isActive,
  );
