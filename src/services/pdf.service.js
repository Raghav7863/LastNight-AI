const PDFDocument = require("pdfkit");

function generatePDF(data) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument();

      let buffers = [];

      doc.on("data", buffers.push.bind(buffers));

      doc.on("end", () => {
        resolve(Buffer.concat(buffers));
      });

      // TITLE
      doc.fontSize(20).text(data.title || "Study Notes", {
        align: "center",
      });

      doc.moveDown();

      // SUMMARY
      if (data.summary) {
        doc.fontSize(12).text("Summary:", { underline: true });
        doc.text(data.summary);
        doc.moveDown();
      }

      // SECTIONS
      if (Array.isArray(data.sections)) {
        data.sections.forEach((section, index) => {
          doc.fontSize(14).text(`${index + 1}. ${section.heading}`, {
            underline: true,
          });

          doc.moveDown(0.5);

          doc.fontSize(11).text(section.content || "");

          doc.moveDown();
        });
      }

      // QUESTIONS
      if (Array.isArray(data.questions) && data.questions.length > 0) {
        doc.addPage();

        doc.fontSize(16).text("Practice Questions", {
          underline: true,
        });

        doc.moveDown();

        data.questions.forEach((q, i) => {
          doc.fontSize(11).text(`${i + 1}. ${q.question}`);
          doc.text(`Answer: ${q.answer}`);
          doc.moveDown();
        });
      }

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
}

module.exports = generatePDF;