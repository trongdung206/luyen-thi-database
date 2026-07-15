const fs = require('fs');
const path = require('path');
const pdf = require('pdf-parse');

const pdfDir = path.join(__dirname, '..', 'Tài liệu Database');
const outputDir = path.join(__dirname, 'extracted_txt');

const pdfFiles = [
  '01_Intro Database_V2_1_forPDF.pdf',
  '02_Relational Databases_V1_2_forPDF.pdf',
  '03_Relational Algebra_forPDF.pdf',
  '04_SQL_part1_V3.pdf',
  '05_SQL_Part2-updated_forPDF.pdf',
  '06_Constraint_Trigger_V1_forPDF.pdf',
  '07_ERD_V1_2.pdf',
  '08_Funtional Dependency_V1_1.pdf',
  '09_Normalization_V1.2.pdf',
  '10_Storage_Indexing-Database_V1.pdf',
  '11_Query Processing_Database_V1.pdf',
  '12_Transaction_Part1_V1.pdf',
  '13_Transaction_Part2_V2.pdf'
];

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function extractText(pdfFile, index) {
  const filePath = path.join(pdfDir, pdfFile);
  const slideNum = String(index + 1).padStart(2, '0');
  const outputFileName = `Slide_${slideNum}.txt`;
  const outputPath = path.join(outputDir, outputFileName);

  console.log(`Extracting: ${pdfFile} -> ${outputFileName}`);

  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdf(dataBuffer);
    
    // Clean up text slightly: reduce too many empty lines
    const cleanedText = data.text
      .replace(/\r\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();

    fs.writeFileSync(outputPath, cleanedText, 'utf-8');
    console.log(`Success: ${outputFileName} saved. Total characters: ${cleanedText.length}`);
  } catch (error) {
    console.error(`Error processing ${pdfFile}:`, error);
  }
}

async function run() {
  for (let i = 0; i < pdfFiles.length; i++) {
    await extractText(pdfFiles[i], i);
  }
  console.log('All extractions complete!');
}

run();
