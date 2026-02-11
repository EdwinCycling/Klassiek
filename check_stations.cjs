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

async function validateStations() {
    const stationsPath = path.join(__dirname, 'config', 'stations.ts');
    const content = fs.readFileSync(stationsPath, 'utf8');
    
    const stationRegex = /\{[\s\S]*?id:\s*'([^']*)'[\s\S]*?name:\s*'([^']*)'[\s\S]*?url:\s*'([^']*)'[\s\S]*?image:\s*'([^']*)'[\s\S]*?\}/g;
    
    let match;
    const stations = [];
    while ((match = stationRegex.exec(content)) !== null) {
        stations.push({
            id: match[1],
            name: match[2],
            url: match[3],
            image: match[4]
        });
    }

    console.log(`Checking ${stations.length} stations...`);

    for (const station of stations) {
        process.stdout.write(`Checking ${station.name}... `);
        const isStreamOk = await checkUrl(station.url);
        const isImageOk = await checkUrl(station.image);
        
        if (isStreamOk && isImageOk) {
            console.log('OK');
        } else {
            console.log('FAILED');
            if (!isStreamOk) console.log(`  Stream FAILED: ${station.url}`);
            if (!isImageOk) console.log(`  Image FAILED: ${station.image}`);
        }
    }
}

validateStations();
