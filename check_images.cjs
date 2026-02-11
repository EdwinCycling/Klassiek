const fs = require('fs');
const path = require('path');

async function checkUrl(url) {
    try {
        const response = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(5000) });
        return response.ok;
    } catch (error) {
        try {
            const response = await fetch(url, { method: 'GET', signal: AbortSignal.timeout(10000) });
            return response.ok;
        } catch (err) {
            return false;
        }
    }
}

async function checkImages() {
    const stationsPath = path.join(__dirname, 'config', 'stations.ts');
    const content = fs.readFileSync(stationsPath, 'utf8');
    
    // Find all image URLs
    const imageRegex = /image:\s*'([^']*)'/g;
    let match;
    const images = [];
    while ((match = imageRegex.exec(content)) !== null) {
        images.push(match[1]);
    }

    console.log(`Checking ${images.length} images...`);
    for (const url of images) {
        const ok = await checkUrl(url);
        console.log(`${ok ? 'OK' : 'FAILED'}: ${url}`);
    }
}

checkImages();
