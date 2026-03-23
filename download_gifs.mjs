import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const targetDir = path.join(__dirname, 'public', 'services-gifs');

if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
}

const emojis = {
    webdev: '1f4bb',       // Laptop
    webdesign: '270f_fe0f', // Pencil
    responsive: '1f4f2',   // Mobile Phone with arrow
    product: '1f4e6',      // Package
    animations: '1f3ac',   // Clapper board
    hacking: '1f510',      // Locked with key
    designer: '1fa84',     // Magic Wand
    frontend: '1f5a5_fe0f',// Desktop Computer
    backend: '2699_fe0f',  // Gear
    iot: '1f4a1',          // Light Bulb
    networking: '1f30e',   // Earth rotating
    programmer: '2328_fe0f',// Keyboard
    wordpress: '1f4d6'     // Open book
};

// Fallback is always the beautiful animated laptop
const fallbackUrl = 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f4bb/512.gif';

async function download(hex, dest) {
    let url = `https://fonts.gstatic.com/s/e/notoemoji/latest/${hex}/512.gif`;
    let response = await fetch(url);
    const ct = response.headers.get('content-type') || '';
    
    // Noto Emojis never use LFS. They return 404s/HTML if invalid.
    if (!response.ok || ct.includes('text/html')) {
        console.log(`Fallback for ${dest}`);
        response = await fetch(fallbackUrl);
    }
    
    const buffer = Buffer.from(await response.arrayBuffer());
    fs.writeFileSync(dest, buffer);
}

async function run() {
    console.log("Fetching pristine Noto Emojis...");
    for (const [name, hex] of Object.entries(emojis)) {
        const dest = path.join(targetDir, `${name}.gif`);
        try {
            await download(hex, dest);
            console.log(`Downloaded ${name}`);
        } catch (e) {
            console.error(`Failed: ${name}`, e);
        }
    }
    console.log("DONE!");
}

run();
