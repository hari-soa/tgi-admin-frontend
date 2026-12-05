import { useState } from "react";
import ResultExportPreviewModal from "../modals/ResultExportPreviewModal";
import {
  EMPTY_TEXT,
  PENDING_LIST_CONTAINER,
  SECTION_CONTAINER,
  SECTION_TITLE,
} from "../../styles/AdminDashboardStyles";
import {
  EXPORT_BUTTON,
  EXPORT_CARD,
  EXPORT_CARD_HEADER,
  EXPORT_CARD_TEXT,
  EXPORT_CARD_TITLE,
  EXPORT_EXAM_ITEM,
  EXPORT_EXAM_LIST,
  EXPORT_GRID,
  EXPORT_YEAR_BADGE,
} from "../../styles/ResultExportStyles";
import {
  CLASS_GROUP_LABELS,
  EXAM_TYPE_LABELS,
  TERM_LABELS,
} from "../../utils/labels";

const getStatusText = (classOverview) => {
  if (classOverview.annualTranscriptAvailable) {
    return "Les 6 examens ont des notes : le relevé de notes annuel est disponible.";
  }
  if (classOverview.exams.length === 0) {
    return "Aucun examen n'a encore de notes validées.";
  }
  return `${classOverview.exams.length} examen(s) sur 6 ont des notes validées.`;
};

export const ResultExportSection = ({
  classOverviews,
  onArchiveAcademicYear,
}) => {
  const [exportedClassGroup, setExportedClassGroup] = useState(null);

  const exportedClassOverview =
    classOverviews.find(
      (classOverview) => classOverview.classGroup === exportedClassGroup,
    ) || null;

  return (
    <div className={SECTION_CONTAINER}>
      <h3 className={SECTION_TITLE}>Exportation des résultats</h3>
      <div className={PENDING_LIST_CONTAINER}>
        {classOverviews.length === 0 ? (
          <p className={EMPTY_TEXT}>Aucune classe à exporter.</p>
        ) : (
          <div className={EXPORT_GRID}>
            {classOverviews.map((classOverview) => (
              <div key={classOverview.classGroup} className={EXPORT_CARD}>
                <div>
                  <div className={EXPORT_CARD_HEADER}>
                    <h4 className={EXPORT_CARD_TITLE}>
                      {CLASS_GROUP_LABELS[classOverview.classGroup]}
                    </h4>
                    <span className={EXPORT_YEAR_BADGE}>
                      {classOverview.academicYear}
                    </span>
                  </div>
                  <p className={EXPORT_CARD_TEXT}>
                    {classOverview.studentCount} élève(s) •{" "}
                    {getStatusText(classOverview)}
                  </p>
                  <ul className={EXPORT_EXAM_LIST}>
                    {classOverview.exams.map((exam) => (
                      <li
                        key={`${exam.term}-${exam.examType}`}
                        className={EXPORT_EXAM_ITEM}
                      >
                        {EXAM_TYPE_LABELS[exam.examType]},{" "}
                        {TERM_LABELS[exam.term]} — {exam.subjectCount}{" "}
                        matière(s)
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={() => setExportedClassGroup(classOverview.classGroup)}
                  disabled={
                    classOverview.exams.length === 0 ||
                    classOverview.studentCount === 0
                  }
                  className={EXPORT_BUTTON}
                >
                  Exporter
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {exportedClassOverview && (
        <ResultExportPreviewModal
          classOverview={exportedClassOverview}
          onClose={() => setExportedClassGroup(null)}
          onArchiveAcademicYear={onArchiveAcademicYear}
        />
      )}
    </div>
  );
};

export default ResultExportSection;
