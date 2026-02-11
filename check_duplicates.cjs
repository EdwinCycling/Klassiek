const fs = require('fs');
const path = require('path');

function checkDuplicates() {
    const stationsPath = path.join(__dirname, 'config', 'stations.ts');
    const content = fs.readFileSync(stationsPath, 'utf8');
    
    const imageRegex = /image:\s*'([^']*)'/g;
    let match;
    const images = new Map();
    const stationRegex = /\{[\s\S]*?id:\s*'([^']*)'[\s\S]*?name:\s*'([^']*)'[\s\S]*?image:\s*'([^']*)'/g;
    
    while ((match = stationRegex.exec(content)) !== null) {
        const id = match[1];
        const name = match[2];
        const image = match[3];
        
        if (images.has(image)) {
            images.get(image).push({ id, name });
        } else {
            images.set(image, [{ id, name }]);
        }
    }

    console.log('Duplicate Images:');
    let found = false;
    for (const [image, stations] of images.entries()) {
        if (stations.length > 1) {
            found = true;
            console.log(`Image: ${image}`);
            for (const s of stations) {
                console.log(`  - ${s.name} (${s.id})`);
            }
        }
    }
    if (!found) console.log('No duplicates found.');
}

checkDuplicates();
