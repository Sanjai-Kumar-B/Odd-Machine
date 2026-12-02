
const fs = require('fs');
const path = require('path');

const sourcePath = path.join(__dirname, 'Nxra_logo1.svg');
const destPath = path.join(__dirname, 'public', 'Nxra_logo1.svg');

try {
    let content = fs.readFileSync(sourcePath, 'utf8');
    const rectsToRemove = '<rect x="-25.2" width="302.4" fill="#ffffff" y="-14.4" height="172.799997" fill-opacity="1"/><rect x="-25.2" width="302.4" fill="#000000" y="-14.4" height="172.799997" fill-opacity="1"/>';

    if (content.includes(rectsToRemove)) {
        content = content.replace(rectsToRemove, '');
        console.log('Found and removed background rects.');
    } else {
        console.log('Warning: Background rects pattern not found exactly as expected.');
        // Fallback: try removing them individually if spacing differs, though unlikely given SVG structure
    }

    fs.writeFileSync(destPath, content, 'utf8');
    console.log(`Wrote processed SVG to ${destPath}`);

} catch (err) {
    console.error('Error processing SVG:', err);
    process.exit(1);
}
