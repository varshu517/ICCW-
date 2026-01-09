const fs = require('fs');
const path = require('path');

const csvPath = path.join(__dirname, 'vehicle_wash_data.csv');
const content = fs.readFileSync(csvPath, 'utf8');
const lines = content.trim().split(/\r?\n/);
const headers = lines[0].split(',').map(h => h.trim());

// Simple CSV parser that handles quotes
function parseLine(line) {
    const result = [];
    let start = 0;
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
        if (line[i] === '"') {
            inQuotes = !inQuotes;
        } else if (line[i] === ',' && !inQuotes) {
            result.push(line.substring(start, i));
            start = i + 1;
        }
    }
    result.push(line.substring(start));
    return result.map(c => c.replace(/^"|"$/g, '').trim());
}

const eqIndex = headers.indexOf("Type of Equipment Used");
console.log("Index:", eqIndex);

const counts = {};
lines.slice(1).forEach(l => {
    const cols = parseLine(l);
    const val = cols[eqIndex];
    counts[val] = (counts[val] || 0) + 1;
});

console.log("Unique values:");
Object.keys(counts).sort().forEach(k => {
    console.log(`"${k}": ${counts[k]}`);
});
