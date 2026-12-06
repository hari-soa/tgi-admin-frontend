import {
  DEMO_ACADEMIC_YEAR,
  DEMO_ADMIN_ID,
  DEMO_CLASS_GROUPS,
  DEMO_SECRETARY_ID,
  DEMO_TEACHERS,
  getActiveDemoStudentsOfClass,
} from "./demoPeople";

const SESSION_CREATION_DATE = "2026-10-12T08:00:00.000Z";
const ANNOUNCEMENT_AUTHOR_FIRST_NAME = "Demo";
const ANNOUNCEMENT_AUTHOR_LAST_NAME = "Admin";
const FIRST_GRADE_BASE = 9;
const GRADE_VARIATION_RANGE = 10;
const GRADE_SPREAD_STEP = 5;
const HALF_POINT = 0.5;
const NO_ABSENT_STUDENT = -1;

export const DEMO_EXAM_SEQUENCE = [
  { term: "FIRST_TRIMESTER", examType: "SEMI_TRIMESTER" },
  { term: "FIRST_TRIMESTER", examType: "TRIMESTER" },
  { term: "SECOND_TRIMESTER", examType: "SEMI_TRIMESTER" },
  { term: "SECOND_TRIMESTER", examType: "TRIMESTER" },
  { term: "THIRD_TRIMESTER", examType: "SEMI_TRIMESTER" },
  { term: "THIRD_TRIMESTER", examType: "TRIMESTER" },
];

const EXAMS_WITH_GRADES_BY_CLASS = {
  SECONDE: 6,
  PREMIERE: 3,
  TERMINALE: 1,
};

const SUBJECT_BLUEPRINTS = [
  { id: "demo-subject-mathematics", name: "Mathématiques", coefficient: 4, teacherId: "demo-teacher-1" },
  { id: "demo-subject-physics", name: "Physique-Chimie", coefficient: 3, teacherId: "demo-teacher-2" },
  { id: "demo-subject-electricity", name: "Électricité industrielle", coefficient: 5, teacherId: "demo-teacher-3" },
  { id: "demo-subject-mechanics", name: "Mécanique générale", coefficient: 4, teacherId: "demo-teacher-4" },
  { id: "demo-subject-drawing", name: "Dessin technique", coefficient: 2, teacherId: "demo-teacher-3" },
  { id: "demo-subject-french", name: "Français", coefficient: 3, teacherId: "demo-teacher-1" },
  { id: "demo-subject-english", name: "Anglais", coefficient: 2, teacherId: "demo-teacher-4" },
];

const SESSION_BLUEPRINTS = [
  {
    id: "demo-session-1",
    classGroup: "SECONDE",
    subjectId: "demo-subject-mathematics",
    examType: "TRIMESTER",
    term: "FIRST_TRIMESTER",
    status: "OPEN",
    seed: 1,
    absentRank: NO_ABSENT_STUDENT,
  },
  {
    id: "demo-session-2",
    classGroup: "PREMIERE",
    subjectId: "demo-subject-electricity",
    examType: "SEMI_TRIMESTER",
    term: "FIRST_TRIMESTER",
    status: "PENDING_REVIEW",
    seed: 2,
    absentRank: 1,
  },
  {
    id: "demo-session-3",
    classGroup: "SECONDE",
    subjectId: "demo-subject-physics",
    examType: "SEMI_TRIMESTER",
    term: "FIRST_TRIMESTER",
    status: "PENDING_REVIEW",
    seed: 3,
    absentRank: NO_ABSENT_STUDENT,
  },
  {
    id: "demo-session-4",
    classGroup: "TERMINALE",
    subjectId: "demo-subject-mechanics",
    examType: "SEMI_TRIMESTER",
    term: "FIRST_TRIMESTER",
    status: "VALIDATED",
    seed: 4,
    absentRank: 2,
  },
];

const ATTENDANCE_BLUEPRINTS = [
  {
    slotId: "demo-slot-1",
    teacherId: "demo-teacher-1",
    subjectId: "demo-subject-mathematics",
    targetClass: "SECONDE",
    startTime: "08:00:00",
    endTime: "10:00:00",
    status: "PRESENT",
    lateDurationMinutes: 0,
    motif: null,
  },
  {
    slotId: "demo-slot-2",
    teacherId: "demo-teacher-2",
    subjectId: "demo-subject-physics",
    targetClass: "PREMIERE",
    startTime: "08:00:00",
    endTime: "10:00:00",
    status: "LATE",
    lateDurationMinutes: 15,
    motif: null,
  },
  {
    slotId: "demo-slot-3",
    teacherId: "demo-teacher-3",
    subjectId: "demo-subject-electricity",
    targetClass: "TERMINALE",
    startTime: "10:15:00",
    endTime: "12:15:00",
    status: "ABSENT",
    lateDurationMinutes: 0,
    motif: "Formation pédagogique (donnée fictive)",
  },
  {
    slotId: "demo-slot-4",
    teacherId: "demo-teacher-4",
    subjectId: "demo-subject-mechanics",
    targetClass: "SECONDE",
    startTime: "13:30:00",
    endTime: "15:30:00",
    status: "PENDING",
    lateDurationMinutes: 0,
    motif: null,
  },
];

const findTeacher = (teacherId) =>
  DEMO_TEACHERS.find((teacher) => teacher.id === teacherId);

const buildSubject = (blueprint) => {
  const teacher = findTeacher(blueprint.teacherId);
  return {
    id: blueprint.id,
    name: blueprint.name,
    coefficient: blueprint.coefficient,
    isActive: true,
    createdAt: SESSION_CREATION_DATE,
    assignments: DEMO_CLASS_GROUPS.map((classGroup) => ({
      classGroup,
      teacherId: teacher.id,
      teacherFirstName: teacher.firstName,
      teacherLastName: teacher.lastName,
    })),
  };
};

export const DEMO_SUBJECTS = SUBJECT_BLUEPRINTS.map(buildSubject);

const findSubject = (subjectId) =>
  DEMO_SUBJECTS.find((subject) => subject.id === subjectId);

const buildGradeValue = (studentRank, seed) =>
  FIRST_GRADE_BASE +
  ((studentRank * GRADE_SPREAD_STEP + seed) % GRADE_VARIATION_RANGE) +
  (studentRank % 2) * HALF_POINT;

const buildGradeEntries = (classGroup, seed, absentRank) =>
  getActiveDemoStudentsOfClass(classGroup).map((student, studentRank) => ({
    studentId: student.id,
    value: studentRank === absentRank ? null : buildGradeValue(studentRank, seed),
  }));

const buildGradeSession = (blueprint) => {
  const subject = findSubject(blueprint.subjectId);
  const isSubmitted = blueprint.status !== "OPEN";
  const isValidated = blueprint.status === "VALIDATED";
  const draftGrades = buildGradeEntries(
    blueprint.classGroup,
    blueprint.seed,
    blueprint.absentRank,
  );
  const absences = isSubmitted
    ? draftGrades
        .filter((entry) => entry.value === null)
        .map((entry) => ({
          studentId: entry.studentId,
          motif: "Absence justifiée (donnée fictive)",
          recordedAt: SESSION_CREATION_DATE,
        }))
    : [];

  return {
    id: blueprint.id,
    classGroup: blueprint.classGroup,
    subjectId: subject.id,
    subjectName: subject.name,
    subjectCoefficient: subject.coefficient,
    examType: blueprint.examType,
    term: blueprint.term,
    academicYear: DEMO_ACADEMIC_YEAR,
    status: blueprint.status,
    draftGrades,
    absences,
    createdByAdminId: DEMO_ADMIN_ID,
    submittedBySecretaryId: isSubmitted ? DEMO_SECRETARY_ID : null,
    validatedByAdminId: isValidated ? DEMO_ADMIN_ID : null,
    createdAt: SESSION_CREATION_DATE,
    submittedAt: isSubmitted ? SESSION_CREATION_DATE : null,
    validatedAt: isValidated ? SESSION_CREATION_DATE : null,
  };
};

export const DEMO_GRADE_SESSIONS = SESSION_BLUEPRINTS.map(buildGradeSession);

const buildClassOverview = (classGroup) => {
  const exams = DEMO_EXAM_SEQUENCE.slice(
    0,
    EXAMS_WITH_GRADES_BY_CLASS[classGroup],
  ).map((exam, examIndex) => ({
    ...exam,
    subjectCount: 4 + (examIndex % 3),
  }));
  const currentExam = exams.at(-1);

  return {
    classGroup,
    academicYear: DEMO_ACADEMIC_YEAR,
    studentCount: getActiveDemoStudentsOfClass(classGroup).length,
    exams,
    currentExam: { term: currentExam.term, examType: currentExam.examType },
    annualTranscriptAvailable: exams.length === DEMO_EXAM_SEQUENCE.length,
  };
};

export const DEMO_CLASS_OVERVIEWS = DEMO_CLASS_GROUPS.map(buildClassOverview);

export const DEMO_ANNOUNCEMENTS = [
  {
    id: "demo-announcement-1",
    title: "Reprise des cours du deuxième trimestre",
    content:
      "Les cours reprendront lundi à 7h30. Merci de respecter les horaires et de venir en uniforme complet.",
    authorId: DEMO_ADMIN_ID,
    authorFirstName: ANNOUNCEMENT_AUTHOR_FIRST_NAME,
    authorLastName: ANNOUNCEMENT_AUTHOR_LAST_NAME,
    targetScope: "ALL",
    targetValue: null,
    targetClasses: [],
    priority: "URGENT",
    createdAt: "2026-11-30T08:00:00.000Z",
    updatedAt: "2026-11-30T08:00:00.000Z",
  },
  {
    id: "demo-announcement-2",
    title: "Réunion des parents de Terminale",
    content:
      "Une réunion d'information sur l'orientation après le baccalauréat est organisée pour les parents de Terminale.",
    authorId: DEMO_ADMIN_ID,
    authorFirstName: ANNOUNCEMENT_AUTHOR_FIRST_NAME,
    authorLastName: ANNOUNCEMENT_AUTHOR_LAST_NAME,
    targetScope: "CLASS",
    targetValue: null,
    targetClasses: ["TERMINALE"],
    priority: "NORMAL",
    createdAt: "2026-11-25T09:30:00.000Z",
    updatedAt: "2026-11-25T09:30:00.000Z",
  },
  {
    id: "demo-announcement-3",
    title: "Journée sportive de l'établissement",
    content:
      "La journée sportive annuelle aura lieu samedi prochain. Tous les élèves sont invités à y participer.",
    authorId: DEMO_ADMIN_ID,
    authorFirstName: ANNOUNCEMENT_AUTHOR_FIRST_NAME,
    authorLastName: ANNOUNCEMENT_AUTHOR_LAST_NAME,
    targetScope: "ALL",
    targetValue: null,
    targetClasses: [],
    priority: "NORMAL",
    createdAt: "2026-11-18T10:00:00.000Z",
    updatedAt: "2026-11-18T10:00:00.000Z",
  },
];

const buildAttendanceCard = (blueprint, blueprintIndex, dayOfWeek, attendanceDate) => {
  const teacher = findTeacher(blueprint.teacherId);
  const hasArrived = blueprint.status === "PRESENT" || blueprint.status === "LATE";

  return {
    slotId: blueprint.slotId,
    attendanceId:
      blueprint.status === "PENDING" ? null : `demo-attendance-${blueprintIndex + 1}`,
    teacherId: teacher.id,
    teacherFirstName: teacher.firstName,
    teacherLastName: teacher.lastName,
    subjectId: blueprint.subjectId,
    subjectName: findSubject(blueprint.subjectId).name,
    targetClass: blueprint.targetClass,
    dayOfWeek,
    startTime: blueprint.startTime,
    endTime: blueprint.endTime,
    attendanceDate,
    status: blueprint.status,
    actualCheckInTime: hasArrived ? `${attendanceDate}T05:05:00.000Z` : null,
    lateDurationMinutes: blueprint.lateDurationMinutes,
    motif: blueprint.motif,
  };
};

export const buildDemoAttendanceCards = (dayOfWeek, attendanceDate) =>
  ATTENDANCE_BLUEPRINTS.map((blueprint, blueprintIndex) =>
    buildAttendanceCard(blueprint, blueprintIndex, dayOfWeek, attendanceDate),
  );
