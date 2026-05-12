function notesTemplate(data) {

    return `
    <!DOCTYPE html>
    <html>

    <head>

    <script src="https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.min.js"></script>

<script>
    mermaid.initialize({
        startOnLoad: true
    });
</script>

        <style>

            body {
                font-family: Arial;
                padding: 40px;
                line-height: 1.6;
                color: #222;
            }

            h1 {
                color: #111827;
                border-bottom: 2px solid #e5e7eb;
                padding-bottom: 10px;
            }

            h2 {
                margin-top: 30px;
                color: #2563eb;
            }

            .summary {
                background: #f3f4f6;
                padding: 15px;
                border-radius: 10px;
            }

            .question {
                margin-top: 20px;
                padding: 15px;
                background: #eff6ff;
                border-left: 4px solid #2563eb;
            }

        </style>

    </head>

    <body>

        <h1>${data.title}</h1>

        <div class="summary">
            <strong>Summary:</strong>
            <p>${data.summary}</p>
        </div>

        ${data.sections.map(section => `
            <div>
                <h2>${section.heading}</h2>
                <p>${section.content}</p>
            </div>
        `).join("")}

        <h2>Important Questions</h2>

        ${data.questions.map(q => `
            <div class="question">
                <h3>${q.question}</h3>
                <p>${q.answer}</p>
            </div>
        `).join("")}

        ${data.diagrams?.length ? `
    <h2>Diagrams</h2>

    ${data.diagrams.map(diagram => `
        <div style="margin-top: 30px;">

            <h3>${diagram.title}</h3>

            <div class="mermaid">
                ${diagram.mermaid}
            </div>

        </div>
    `).join("")}

` : ""}

    </body>

    </html>
    `;
}

module.exports = notesTemplate;