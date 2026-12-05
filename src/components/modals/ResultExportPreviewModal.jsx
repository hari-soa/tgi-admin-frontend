import { useEffect, useState } from "react";
import {
  previewClassAnnualTranscripts,
  previewClassExamReportCards,
} from "../../services/resultExportService";
import { createPdfObjectUrl, downloadPdf } from "../../utils/pdfFiles";
import {
  CLASS_GROUP_LABELS,
  EXAM_TYPE_LABELS,
  TERM_LABELS,
} from "../../utils/labels";
import {
  PREVIEW_BACKDROP,
  PREVIEW_CANCEL_BUTTON,
  PREVIEW_CLOSE_BUTTON,
  PREVIEW_CONTAINER,
  PREVIEW_DOWNLOAD_BUTTON,
  PREVIEW_FOOTER,
  PREVIEW_FOOTER_ACTIONS,
  PREVIEW_FRAME,
  PREVIEW_FRAME_BOX,
  PREVIEW_MESSAGE,
  PREVIEW_SELECT,
  PREVIEW_SUBTITLE,
  PREVIEW_TITLE,
  PREVIEW_WARNING,
} from "../../styles/ResultExportStyles";

const ANNUAL_DOCUMENT_KEY = "ANNUAL";
const EXAM_KEY_SEPARATOR = "|";

const PREVIEW_STATUS = {
  LOADING: "loading",
  READY: "ready",
  ERROR: "error",
};

const EMPTY_PREVIEW = {
  status: PREVIEW_STATUS.LOADING,
  document: null,
  objectUrl: "",
  errorMessage: "",
};

const toDocumentKey = (exam) =>
  `${exam.term}${EXAM_KEY_SEPARATOR}${exam.examType}`;

const parseDocumentKey = (documentKey) => {
  const [term, examType] = documentKey.split(EXAM_KEY_SEPARATOR);
  return { term, examType };
};

const loadDocument = (classGroup, documentKey) =>
  documentKey === ANNUAL_DOCUMENT_KEY
    ? previewClassAnnualTranscripts(classGroup)
    : previewClassExamReportCards(classGroup, parseDocumentKey(documentKey));

const getExamOptionLabel = (exam) =>
  `Bulletins — ${EXAM_TYPE_LABELS[exam.examType]}, ${TERM_LABELS[exam.term]}`;

export const ResultExportPreviewModal = ({
  classOverview,
  onClose,
  onArchiveAcademicYear,
}) => {
  const { classGroup, exams, currentExam, annualTranscriptAvailable } =
    classOverview;

  const [selectedDocumentKey, setSelectedDocumentKey] = useState(
    currentExam ? toDocumentKey(currentExam) : ANNUAL_DOCUMENT_KEY,
  );
  const [preview, setPreview] = useState(EMPTY_PREVIEW);
  const [reloadCounter, setReloadCounter] = useState(0);
  const [isConfirmingArchive, setIsConfirmingArchive] = useState(false);
  const [isArchiving, setIsArchiving] = useState(false);

  const isAnnualDocument = selectedDocumentKey === ANNUAL_DOCUMENT_KEY;
  const isPreviewReady = preview.status === PREVIEW_STATUS.READY;

  useEffect(() => {
    const request = { isCancelled: false };
    setPreview(EMPTY_PREVIEW);
    setIsConfirmingArchive(false);

    loadDocument(classGroup, selectedDocumentKey)
      .then((document) => {
        if (request.isCancelled) return;
        setPreview({
          status: PREVIEW_STATUS.READY,
          document,
          objectUrl: createPdfObjectUrl(document.pdfBase64),
          errorMessage: "",
        });
      })
      .catch((error) => {
        if (request.isCancelled) return;
        setPreview({
          ...EMPTY_PREVIEW,
          status: PREVIEW_STATUS.ERROR,
          errorMessage: error.message,
        });
      });

    return () => {
      request.isCancelled = true;
    };
  }, [classGroup, selectedDocumentKey, reloadCounter]);

  useEffect(
    () => () => {
      if (preview.objectUrl) URL.revokeObjectURL(preview.objectUrl);
    },
    [preview.objectUrl],
  );

  const handleDownload = async () => {
    if (isAnnualDocument && !isConfirmingArchive) {
      setIsConfirmingArchive(true);
      return;
    }

    downloadPdf(preview.document.fileName, preview.document.pdfBase64);
    if (!isAnnualDocument) return;

    setIsArchiving(true);
    const hasArchived = await onArchiveAcademicYear(classGroup);
    setIsArchiving(false);
    if (hasArchived) onClose();
  };

  const getDownloadLabel = () => {
    if (!isAnnualDocument) return "Télécharger le PDF";
    return isConfirmingArchive
      ? "Confirmer le téléchargement et la clôture"
      : "Télécharger et clôturer l'année";
  };

  return (
    <div className={PREVIEW_BACKDROP}>
      <div className={PREVIEW_CONTAINER}>
        <button onClick={onClose} className={PREVIEW_CLOSE_BUTTON}>
          ✕
        </button>

        <div>
          <h3 className={PREVIEW_TITLE}>
            Exportation — Classe de {CLASS_GROUP_LABELS[classGroup]}
          </h3>
          <p className={PREVIEW_SUBTITLE}>
            Année scolaire {classOverview.academicYear} •{" "}
            {isPreviewReady
              ? `${preview.document.documentCount} document(s), triés par numéro`
              : "Aperçu avant téléchargement"}
          </p>
        </div>

        <select
          value={selectedDocumentKey}
          onChange={(event) => setSelectedDocumentKey(event.target.value)}
          className={PREVIEW_SELECT}
        >
          {exams.map((exam) => (
            <option key={toDocumentKey(exam)} value={toDocumentKey(exam)}>
              {getExamOptionLabel(exam)}
            </option>
          ))}
          <option
            value={ANNUAL_DOCUMENT_KEY}
            disabled={!annualTranscriptAvailable}
          >
            Relevé de notes annuel
            {annualTranscriptAvailable
              ? ""
              : " (disponible quand les 6 examens ont des notes)"}
          </option>
        </select>

        <div className={PREVIEW_FRAME_BOX}>
          {preview.status === PREVIEW_STATUS.LOADING && (
            <p className={PREVIEW_MESSAGE}>Chargement...</p>
          )}
          {preview.status === PREVIEW_STATUS.ERROR && (
            <button
              onClick={() => setReloadCounter(reloadCounter + 1)}
              className={PREVIEW_MESSAGE}
            >
              {preview.errorMessage} — cliquez ici pour réessayer
            </button>
          )}
          {isPreviewReady && (
            <iframe
              title="Aperçu du PDF"
              src={preview.objectUrl}
              className={PREVIEW_FRAME}
            />
          )}
        </div>

        <div className={PREVIEW_FOOTER}>
          {isConfirmingArchive ? (
            <p className={PREVIEW_WARNING}>
              Après le téléchargement, les exportations de cette classe
              repartent à zéro et une nouvelle année scolaire commence. Les
              résultats restent dans le profil de chaque élève.
            </p>
          ) : (
            <span />
          )}
          <div className={PREVIEW_FOOTER_ACTIONS}>
            <button onClick={onClose} className={PREVIEW_CANCEL_BUTTON}>
              Fermer
            </button>
            <button
              onClick={handleDownload}
              disabled={!isPreviewReady || isArchiving}
              className={PREVIEW_DOWNLOAD_BUTTON}
            >
              {getDownloadLabel()}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultExportPreviewModal;
