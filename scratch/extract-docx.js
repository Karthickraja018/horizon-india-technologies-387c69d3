const fs = require('fs');
const path = require('path');
const mammoth = require('mammoth');

async function extractText() {
    const filePath = path.resolve('d:/Projects/HIT/GENERAL CATALOGUE.docx');
    try {
        const result = await mammoth.extractRawText({ path: filePath });
        fs.writeFileSync(path.resolve(__dirname, 'catalogue_text.txt'), result.value);
        console.log('Successfully extracted text to scratch/catalogue_text.txt');
    } catch (error) {
        console.error('Error extracting text:', error);
    }
}

extractText();
