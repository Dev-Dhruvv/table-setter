const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

// Load environment variables
require('dotenv').config({ path: '.env.local' });

const domain = process.env.NEXT_PUBLIC_DOMAIN || 'https://yourdomain.com';
const url = `${domain}/find-seat`;

async function generateQR() {
  try {
    const outputDir = path.join(process.cwd(), 'public');
    
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Generate QR code as PNG
    const pngPath = path.join(outputDir, 'qr-code.png');
    await QRCode.toFile(pngPath, url, {
      width: 1000,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    });

    // Generate QR code as SVG
    const svgPath = path.join(outputDir, 'qr-code.svg');
    const svgString = await QRCode.toString(url, {
      type: 'svg',
      margin: 2,
    });
    fs.writeFileSync(svgPath, svgString);

    // Generate terminal QR for display
    const terminalQR = await QRCode.toString(url, {
      type: 'terminal',
      small: true,
    });

    console.log('\n✅ QR Codes generated successfully!\n');
    console.log('Files created:');
    console.log(`  - ${pngPath}`);
    console.log(`  - ${svgPath}`);
    console.log('\nQR Code points to:');
    console.log(`  ${url}`);
    console.log('\nScan this QR code:');
    console.log(terminalQR);
  } catch (error) {
    console.error('Error generating QR code:', error);
  }
}

// Allow custom URL from command line
const customUrl = process.argv[2];
if (customUrl) {
  generateQRWithUrl(customUrl);
} else {
  generateQR();
}

async function generateQRWithUrl(url) {
  try {
    const terminalQR = await QRCode.toString(url, {
      type: 'terminal',
      small: true,
    });
    console.log('\nQR Code for:', url);
    console.log(terminalQR);
  } catch (error) {
    console.error('Error:', error);
  }
}
