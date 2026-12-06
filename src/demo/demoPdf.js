const PDF_HEADER = "%PDF-1.4\n";
const PAGE_WIDTH = 595;
const PAGE_HEIGHT = 842;
const OFFSET_DIGITS = 10;

const buildPageContent = (title) =>
  `BT /F1 22 Tf 60 780 Td (${title}) Tj 0 -34 Td /F1 12 Tf (Document de demonstration - donnees factices) Tj ET`;

const buildPdfObjects = (title) => {
  const content = buildPageContent(title);
  return [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>`,
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
};

const serializeObjects = (objects) =>
  objects.reduce(
    (serialized, objectBody, index) => ({
      text: `${serialized.text}${index + 1} 0 obj\n${objectBody}\nendobj\n`,
      offsets: [...serialized.offsets, PDF_HEADER.length + serialized.text.length],
    }),
    { text: "", offsets: [] },
  );

const buildCrossReferenceTable = (offsets, objectCount) => {
  const entries = offsets
    .map((offset) => `${String(offset).padStart(OFFSET_DIGITS, "0")} 00000 n \n`)
    .join("");
  return `xref\n0 ${objectCount + 1}\n0000000000 65535 f \n${entries}`;
};

export const buildDemoPdfBase64 = (title) => {
  const objects = buildPdfObjects(title);
  const serialized = serializeObjects(objects);
  const crossReferenceStart = PDF_HEADER.length + serialized.text.length;
  const crossReferenceTable = buildCrossReferenceTable(
    serialized.offsets,
    objects.length,
  );
  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${crossReferenceStart}\n%%EOF`;

  return btoa(`${PDF_HEADER}${serialized.text}${crossReferenceTable}${trailer}`);
};
