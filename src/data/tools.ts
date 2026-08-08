export interface Tool {
  name: string;
  slug: string;
  icon: string;
  shortDesc: string;
  description: string;
  category: string;
  ready: boolean;
}

export const toolsList: Tool[] = [
  {
    name: 'JPG ↔ PNG Converter',
    slug: 'jpg-to-png',
    icon: '🖼️',
    shortDesc: 'Convert between JPG and PNG formats',
    description: 'Convert your JPG/JPEG images to PNG or PNG to JPG instantly. Free, fast, and secure — everything happens in your browser.',
    category: 'Image Tools',
    ready: true,
  },
  {
    name: 'PDF to Word Converter',
    slug: 'pdf-to-word',
    icon: '📄',
    shortDesc: 'Convert PDF files to Word documents',
    description: 'Transform your PDF files into editable Word (.docx) documents while preserving text and formatting.',
    category: 'Document Tools',
    ready: true,
  },
  {
    name: 'PNG to JPG Converter',
    slug: 'png-to-jpg',
    icon: '📸',
    shortDesc: 'Convert PNG images to JPG format',
    description: 'Quickly convert PNG images to compressed JPG format. Reduce file size while maintaining visual quality.',
    category: 'Image Tools',
    ready: false,
  },
  {
    name: 'Image to Text (OCR)',
    slug: 'image-to-text',
    icon: '🔍',
    shortDesc: 'Extract text from images',
    description: 'Extract text from images using advanced OCR technology. Supports multiple languages and formats.',
    category: 'Image Tools',
    ready: false,
  },
  {
    name: 'JSON to CSV Converter',
    slug: 'json-to-csv',
    icon: '📊',
    shortDesc: 'Convert JSON data to CSV format',
    description: 'Easily convert JSON data into CSV spreadsheet format for use in Excel, Google Sheets, and more.',
    category: 'Developer Tools',
    ready: false,
  },
  {
    name: 'WebP to PNG Converter',
    slug: 'webp-to-png',
    icon: '🌐',
    shortDesc: 'Convert WebP images to PNG',
    description: 'Convert modern WebP images to universally supported PNG format instantly.',
    category: 'Image Tools',
    ready: false,
  },
  {
    name: 'HEIC to JPG Converter',
    slug: 'heic-to-jpg',
    icon: '📱',
    shortDesc: 'Convert iPhone HEIC photos to JPG',
    description: 'Convert HEIC/HEIF photos from iPhone to standard JPG format that works everywhere.',
    category: 'Image Tools',
    ready: false,
  },
  {
    name: 'QR Code Generator',
    slug: 'qr-code-generator',
    icon: '📱',
    shortDesc: 'Generate QR codes instantly',
    description: 'Create custom QR codes for URLs, text, WiFi, and more. Download in PNG or SVG format.',
    category: 'Utility Tools',
    ready: false,
  },
  {
    name: 'Password Generator',
    slug: 'password-generator',
    icon: '🔐',
    shortDesc: 'Generate secure passwords',
    description: 'Create strong, random passwords with customizable length, symbols, and complexity.',
    category: 'Security Tools',
    ready: false,
  },
  {
    name: 'Word Counter',
    slug: 'word-counter',
    icon: '📝',
    shortDesc: 'Count words, characters & sentences',
    description: 'Count words, characters, sentences, and paragraphs in your text. Estimate reading time too.',
    category: 'Text Tools',
    ready: false,
  },
  {
    name: 'Color Picker & Converter',
    slug: 'color-picker',
    icon: '🎨',
    shortDesc: 'Pick colors & convert HEX/RGB/HSL',
    description: 'Pick any color and convert between HEX, RGB, HSL, and CMYK formats instantly.',
    category: 'Design Tools',
    ready: false,
  },
  {
    name: 'Base64 Encoder/Decoder',
    slug: 'base64-encoder',
    icon: '🔢',
    shortDesc: 'Encode & decode Base64 strings',
    description: 'Encode text or files to Base64 format, or decode Base64 strings back to their original form.',
    category: 'Developer Tools',
    ready: false,
  },
];
