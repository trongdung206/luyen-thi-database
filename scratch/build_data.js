const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'Chuong_Trinh_On_Tap');
const outputFile = path.join(__dirname, '..', 'web-app', 'data.js');

const slideNames = [
  'Introduction to Databases',
  'Relational Databases',
  'Relational Algebra',
  'SQL Part 1',
  'SQL Part 2',
  'Constraints and Triggers',
  'Entity-Relationship Diagram (ERD)',
  'Functional Dependency',
  'Normalization',
  'Storage & Indexing',
  'Query Processing',
  'Transaction Part 1',
  'Transaction Part 2'
];

function parseQuestions(content) {
  const questions = [];
  
  // Normalize markdown formatting: remove bold markers around "Câu N" with any spaces/dots
  let normalized = content
    .replace(/\*\*\s*Câu\s+(\d+)\s*\.?\s*\*\*/g, 'Câu $1.')
    .replace(/\*\*\s*Câu\s+(\d+)\s*\*\*/g, 'Câu $1.')
    .replace(/^\s*\*?\s*Câu\s+(\d+)\s*\.?\s*/gm, 'Câu $1.');

  // Split by question markers
  const questionBlocks = normalized.split(/(?=^Câu \d+\.)/gm)
    .filter(b => b.trim().match(/^Câu \d+\./));
  
  for (const block of questionBlocks) {
    try {
      const lines = block.trim().split('\n').filter(l => l.trim());
      if (lines.length < 3) continue;
      
      // Extract question number and text
      const qMatch = lines[0].match(/^Câu (\d+)\.\s*(.*)/);
      if (!qMatch) continue;
      
      const qNum = parseInt(qMatch[1]);
      let qText = qMatch[2].trim();
      
      // Collect multi-line question text (lines before first option)
      let firstOptionIdx = -1;
      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim().replace(/^\*\s+/, '');
        if (line.match(/^[A-E]\.\s/)) {
          firstOptionIdx = i;
          break;
        }
      }
      if (firstOptionIdx > 1) {
        for (let i = 1; i < firstOptionIdx; i++) {
          const extra = lines[i].trim();
          if (!extra.startsWith('*') && !extra.startsWith('#') && !extra.startsWith('---')) {
            qText += ' ' + extra;
          }
        }
      }
      
      const options = [];
      let answer = '';
      let explanation = '';
      
      for (let i = 1; i < lines.length; i++) {
        let line = lines[i].trim();
        // Remove markdown list marker "* " or "- " at beginning
        line = line.replace(/^[\*\-]\s+/, '');
        // Remove bold markers
        line = line.replace(/\*\*/g, '');
        
        // Match options A. B. C. D. E.
        const optMatch = line.match(/^([A-E])\.\s*(.*)/);
        if (optMatch) {
          options.push({ label: optMatch[1], text: optMatch[2].trim() });
          continue;
        }
        
        // Match answer
        const ansMatch = line.match(/^Đáp án:?\s*(.*)/);
        if (ansMatch) {
          answer = ansMatch[1].trim();
          continue;
        }
        
        // Match explanation
        const expMatch = line.match(/^Giải thích:?\s*(.*)/);
        if (expMatch) {
          explanation = expMatch[1].trim();
          // Collect continuation lines
          for (let j = i + 1; j < lines.length; j++) {
            let nextLine = lines[j].trim().replace(/^[\*\-]\s+/, '').replace(/\*\*/g, '');
            if (nextLine.match(/^[A-E]\.\s/) || 
                nextLine.match(/^Câu \d+\./) || 
                nextLine.match(/^Đáp án/) || 
                nextLine.startsWith('#') || 
                nextLine.startsWith('---') ||
                nextLine.match(/^PHẦN/) ||
                nextLine.match(/^ĐỢT/)) break;
            explanation += ' ' + nextLine;
          }
          continue;
        }
      }
      
      if (answer) {
        if (options.length >= 2) {
          // Handle multiple correct answers
          const answers = answer.split(/[,&\s]+/).map(a => a.trim()).filter(a => /^[A-E]$/.test(a));
          if (answers.length > 0) {
            questions.push({
              id: qNum,
              question: qText,
              options,
              answer: answers.length > 1 ? answers : answers[0],
              explanation: explanation || '',
              isMultiple: answers.length > 1,
              isFill: false
            });
          }
        } else {
          // Fill in the blank
          questions.push({
            id: qNum,
            question: qText,
            options: [],
            answer: answer,
            explanation: explanation || '',
            isMultiple: false,
            isFill: true
          });
        }
      }
    } catch (e) {
      // Skip malformed questions
    }
  }
  return questions;
}

const slides = [];

for (let i = 1; i <= 13; i++) {
  const slideDir = path.join(dataDir, `Slide_${String(i).padStart(2, '0')}`);
  const slide = {
    id: i,
    name: slideNames[i - 1] || `Slide ${i}`,
    summary: '',
    questions: [],
    essays: ''
  };

  try {
    const summaryFile = path.join(slideDir, 'Summary_Mindmap.md');
    if (fs.existsSync(summaryFile)) {
      slide.summary = fs.readFileSync(summaryFile, 'utf-8');
    }
  } catch (e) {}

  try {
    const questionFile = path.join(slideDir, 'Question_Bank_200.md');
    if (fs.existsSync(questionFile)) {
      const content = fs.readFileSync(questionFile, 'utf-8');
      slide.questions = parseQuestions(content);
    }
  } catch (e) {}

  try {
    const essayFile = path.join(slideDir, 'Essay_Exercises.md');
    if (fs.existsSync(essayFile)) {
      slide.essays = fs.readFileSync(essayFile, 'utf-8');
    }
  } catch (e) {}

  slides.push(slide);
  console.log(`Slide ${String(i).padStart(2,'0')}: ${String(slide.questions.length).padStart(3)} questions | summary ${slide.summary.length} chars | essays ${slide.essays.length} chars`);
}

// Ensure output directory exists
const outputDir = path.dirname(outputFile);
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const totalQ = slides.reduce((sum, s) => sum + s.questions.length, 0);

// Write as JS module
const output = `// Auto-generated data for Database Study App
// Generated: ${new Date().toISOString()}
// Total questions: ${totalQ}
const APP_DATA = ${JSON.stringify(slides, null, 0)};
`;

fs.writeFileSync(outputFile, output, 'utf-8');
console.log(`\n✅ Data written to ${outputFile}`);
console.log(`📊 Total slides: ${slides.length}`);
console.log(`📝 Total questions: ${totalQ}`);
