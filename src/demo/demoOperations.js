import { DEMO_READ_ONLY_MESSAGE } from "./demoConfig";
import { buildDemoPdfBase64 } from "./demoPdf";
import {
  DEMO_ADMIN,
  DEMO_STAFF,
  DEMO_USERS,
  getActiveDemoStudentsOfClass,
} from "./demoPeople";
import {
  DEMO_ANNOUNCEMENTS,
  DEMO_CLASS_OVERVIEWS,
  DEMO_GRADE_SESSIONS,
  DEMO_SUBJECTS,
  buildDemoAttendanceCards,
} from "./demoAcademics";
import {
  buildDemoHistory,
  buildDemoRemarks,
  buildDemoResults,
} from "./demoStudentRecords";

const buildGeneratedPdf = (fileName, title, documentCount) => ({
  fileName,
  pdfBase64: buildDemoPdfBase64(title),
  documentCount,
});

const previewClassDocuments = (classGroup, fileNamePrefix, title) =>
  buildGeneratedPdf(
    `${fileNamePrefix}_${classGroup.toLowerCase()}_demonstration.pdf`,
    title,
    getActiveDemoStudentsOfClass(classGroup).length,
  );

const DEMO_READ_OPERATIONS = {
  getAuthenticatedUser: () => ({ user: DEMO_ADMIN }),
  listUsers: () => ({ users: DEMO_USERS }),
  listStaff: () => ({ users: DEMO_STAFF }),
  listSubjects: () => ({ subjects: DEMO_SUBJECTS }),
  listAnnouncements: () => ({ announcements: DEMO_ANNOUNCEMENTS }),
  listGradeSessions: () => ({ sessions: DEMO_GRADE_SESSIONS }),
  listResultExports: () => ({ classes: DEMO_CLASS_OVERVIEWS }),
  getDailyAttendance: ({ query }) => ({
    cards: buildDemoAttendanceCards(query.day, query.date),
  }),
  getStudentHistory: ({ pathParams }) => ({
    records: buildDemoHistory(pathParams.studentId),
  }),
  getStudentRemarks: ({ pathParams }) => ({
    remarks: buildDemoRemarks(pathParams.studentId),
  }),
  getStudentResults: ({ pathParams }) => ({
    results: buildDemoResults(pathParams.studentId),
  }),
  exportResultPdf: () =>
    buildGeneratedPdf(
      "releve_demonstration.pdf",
      "RELEVE DE NOTES",
      1,
    ),
  previewClassExamReportCards: ({ pathParams }) =>
    previewClassDocuments(pathParams.classGroup, "bulletins", "BULLETINS DE NOTES"),
  previewClassAnnualTranscripts: ({ pathParams }) =>
    previewClassDocuments(pathParams.classGroup, "releves", "RELEVES DE NOTES"),
};

export const runDemoOperation = (operationId, request) => {
  const readOperation = DEMO_READ_OPERATIONS[operationId];

  if (!readOperation) {
    throw new Error(DEMO_READ_ONLY_MESSAGE);
  }
  return readOperation(request);
};
