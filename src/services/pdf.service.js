const puppeteer = require("puppeteer");

async function generatePDF(html) {

    const browser = await puppeteer.launch({

        headless: true
    });

    const page = await browser.newPage();

    await page.setContent(html, {

        waitUntil: "networkidle0"
    });

    // Wait for Mermaid diagrams
    try {

        await page.waitForSelector(".mermaid svg", {

            timeout: 5000
        });

    } catch (err) {

        console.log("No diagrams found");
    }

    const pdfBuffer = await page.pdf({

        format: "A4",

        printBackground: true,

        margin: {
            top: "20px",
            right: "20px",
            bottom: "20px",
            left: "20px"
        }
    });

    await browser.close();

    return pdfBuffer;
}

module.exports = generatePDF;