import { callOperation } from "./api";

export const getResultExports = async () => {
  const data = await callOperation("listResultExports");
  return data.classes;
};

export const previewClassExamReportCards = (classGroup, exam) =>
  callOperation("previewClassExamReportCards", {
    pathParams: { classGroup },
    query: { term: exam.term, examType: exam.examType },
  });

export const previewClassAnnualTranscripts = (classGroup) =>
  callOperation("previewClassAnnualTranscripts", {
    pathParams: { classGroup },
  });

export const archiveClassAcademicYear = async (classGroup) => {
  const data = await callOperation("archiveClassAcademicYear", {
    pathParams: { classGroup },
  });
  return data.archive;
};
