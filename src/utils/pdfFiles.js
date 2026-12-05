const PDF_MIME_TYPE = "application/pdf";

const base64ToBlob = (base64Content) => {
  const bytes = Uint8Array.from(atob(base64Content), (character) =>
    character.charCodeAt(0),
  );
  return new Blob([bytes], { type: PDF_MIME_TYPE });
};

export const createPdfObjectUrl = (pdfBase64) =>
  URL.createObjectURL(base64ToBlob(pdfBase64));

export const downloadPdf = (fileName, pdfBase64) => {
  const objectUrl = createPdfObjectUrl(pdfBase64);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(objectUrl);
};
