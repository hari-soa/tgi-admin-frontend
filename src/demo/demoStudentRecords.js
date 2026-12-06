import {
  DEMO_ACADEMIC_YEAR,
  DEMO_ADMIN_ID,
  DEMO_SECRETARY_ID,
  DEMO_STUDENTS,
} from "./demoPeople";
import { DEMO_SUBJECTS } from "./demoAcademics";

const MINIMUM_HISTORY_COUNT = 2;
const MINIMUM_REMARK_COUNT = 2;
const FIRST_GRADE_BASE = 9;
const GRADE_VARIATION_RANGE = 10;
const STUDENT_SPREAD_STEP = 3;
const SUBJECT_SPREAD_STEP = 5;
const EXAM_SPREAD_STEP = 2;
const DECIMAL_FACTOR = 100;

const EXAM_GRADE_FIELDS = [
  "term1SemiTrimesterGrade",
  "term1TrimesterGrade",
  "term2SemiTrimesterGrade",
  "term2TrimesterGrade",
  "term3SemiTrimesterGrade",
  "term3TrimesterGrade",
];

const HISTORY_BLUEPRINTS = [
  {
    type: "LATENESS",
    startDate: "2026-10-06T06:40:00.000Z",
    endDate: "2026-10-06T06:40:00.000Z",
    reason: "Retard de dix minutes à la première heure (donnée fictive)",
  },
  {
    type: "ABSENCE",
    startDate: "2026-10-20T00:00:00.000Z",
    endDate: "2026-10-21T00:00:00.000Z",
    reason: "Absence justifiée par un certificat fictif",
  },
  {
    type: "INFIRMARY",
    startDate: "2026-11-09T09:15:00.000Z",
    endDate: "2026-11-09T09:15:00.000Z",
    reason: "Passage à l'infirmerie pour un léger malaise (donnée fictive)",
  },
];

const REMARK_BLUEPRINTS = [
  {
    category: "ENCOURAGEMENT",
    content: "Élève sérieux(se), les efforts fournis ce trimestre sont à saluer.",
    createdAt: "2026-11-12T10:00:00.000Z",
  },
  {
    category: "BEHAVIOR",
    content: "Comportement correct en classe, participe volontiers aux travaux de groupe.",
    createdAt: "2026-11-02T10:00:00.000Z",
  },
  {
    category: "WARNING",
    content: "Premier avertissement pour bavardages répétés pendant les cours.",
    createdAt: "2026-10-15T10:00:00.000Z",
  },
];

const findStudentPosition = (studentId) =>
  DEMO_STUDENTS.findIndex((student) => student.id === studentId);

const roundToTwoDecimals = (value) =>
  Math.round(value * DECIMAL_FACTOR) / DECIMAL_FACTOR;

export const buildDemoHistory = (studentId) => {
  const studentPosition = findStudentPosition(studentId);
  if (studentPosition === -1) return [];

  const recordCount = MINIMUM_HISTORY_COUNT + (studentPosition % 2);
  return HISTORY_BLUEPRINTS.slice(0, recordCount).map((blueprint, index) => ({
    id: `demo-history-${studentPosition + 1}-${index + 1}`,
    studentId,
    type: blueprint.type,
    startDate: blueprint.startDate,
    endDate: blueprint.endDate,
    reason: blueprint.reason,
    createdByAdminId: DEMO_ADMIN_ID,
    createdAt: blueprint.startDate,
    updatedAt: blueprint.startDate,
  }));
};

export const buildDemoRemarks = (studentId) => {
  const studentPosition = findStudentPosition(studentId);
  if (studentPosition === -1) return [];

  const remarkCount = MINIMUM_REMARK_COUNT + (studentPosition % 2);
  return REMARK_BLUEPRINTS.slice(0, remarkCount).map((blueprint, index) => ({
    id: `demo-remark-${studentPosition + 1}-${index + 1}`,
    studentId,
    authorId: DEMO_ADMIN_ID,
    authorRole: "ADMIN",
    category: blueprint.category,
    content: blueprint.content,
    createdAt: blueprint.createdAt,
    updatedAt: blueprint.createdAt,
  }));
};

const buildWeightedGrade = (studentPosition, subjectIndex, examIndex, coefficient) => {
  const gradeOutOfTwenty =
    FIRST_GRADE_BASE +
    ((studentPosition * STUDENT_SPREAD_STEP +
      subjectIndex * SUBJECT_SPREAD_STEP +
      examIndex * EXAM_SPREAD_STEP) %
      GRADE_VARIATION_RANGE);
  return roundToTwoDecimals(gradeOutOfTwenty * coefficient);
};

const buildSubjectBreakdown = (subject, subjectIndex, studentPosition) => {
  const weightedGrades = EXAM_GRADE_FIELDS.map((_field, examIndex) =>
    buildWeightedGrade(studentPosition, subjectIndex, examIndex, subject.coefficient),
  );
  const gradeSum = weightedGrades.reduce((sum, grade) => sum + grade, 0);

  return {
    subjectId: subject.id,
    subjectName: subject.name,
    coefficient: subject.coefficient,
    ...Object.fromEntries(
      EXAM_GRADE_FIELDS.map((field, examIndex) => [field, weightedGrades[examIndex]]),
    ),
    subjectOverallAverage: roundToTwoDecimals(gradeSum / weightedGrades.length),
  };
};

const buildAnnualResult = (student, studentPosition) => {
  const subjects = DEMO_SUBJECTS.map((subject, subjectIndex) =>
    buildSubjectBreakdown(subject, subjectIndex, studentPosition),
  );
  const totalCoefficients = subjects.reduce(
    (sum, subject) => sum + subject.coefficient,
    0,
  );
  const weightedSum = subjects.reduce(
    (sum, subject) => sum + subject.subjectOverallAverage,
    0,
  );

  return {
    id: `demo-result-${student.id}`,
    studentId: student.id,
    classGroup: student.classGroup,
    academicYear: DEMO_ACADEMIC_YEAR,
    status: "PUBLISHED",
    subjects,
    totalCoefficients,
    overallAverage: roundToTwoDecimals(weightedSum / totalCoefficients),
    decision: studentPosition % 2 === 0 ? "PROMOTE" : "PENDING",
    classRank: student.classRollNumber,
    createdBySecretaryId: DEMO_SECRETARY_ID,
    approvedByAdminId: DEMO_ADMIN_ID,
    pdfExportUrl: null,
  };
};

export const buildDemoResults = (studentId) => {
  const studentPosition = findStudentPosition(studentId);
  const student = DEMO_STUDENTS[studentPosition];
  if (!student || student.classGroup === "ANCIEN") return [];

  return [buildAnnualResult(student, studentPosition)];
};
