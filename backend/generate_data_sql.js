const fs = require('fs');
const path = require('path');

const topics = ['QUANTITATIVE', 'LOGICAL', 'VERBAL', 'DATA_INTERPRETATION', 'MIXED'];
const difficulties = ['EASY', 'MEDIUM', 'HARD'];

let sql = '';
for (let i = 1; i <= 100; i++) {
    const topic = topics[i % topics.length];
    const difficulty = difficulties[i % difficulties.length];
    sql += "INSERT INTO questions (topic, difficulty, question_text, option_a, option_b, option_c, option_d, correct_option, explanation, created_at) VALUES ('" + topic + "', '" + difficulty + "', 'Sample Question " + i + " for " + topic + " (" + difficulty + ")', 'Option A', 'Option B', 'Option C', 'Option D', 'A', 'Explanation for question " + i + "', NOW());\n";
}

sql += "INSERT INTO tests (title, topic, test_type, duration_minutes, total_questions, created_at) VALUES ('Sample Practice Test', 'MIXED', 'PRACTICE', 30, 20, NOW());\n";
sql += "INSERT INTO tests (title, topic, test_type, duration_minutes, total_questions, created_at) VALUES ('Sample Assessment Test', 'QUANTITATIVE', 'ASSESSMENT', 60, 40, NOW());\n";

const dataSqlPath = path.join(__dirname, 'src', 'main', 'resources', 'data.sql');
fs.writeFileSync(dataSqlPath, sql);
console.log('data.sql created with 100 questions and 2 tests!');
