import * as pdfjs from 'pdfjs-dist';

// Use CDN for worker as it's easier in a client-side only applet
pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export async function extractTextFromPdf(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
  let fullText = '';

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items.map((item: any) => item.str);
    fullText += `--- Page ${i} ---\n` + strings.join(' ') + '\n\n';
  }

  return fullText;
}

export async function extractTextFromImage(file: File): Promise<string> {
  // For images, we can either use OCR or send directly to Gemini
  // Since Gemini handles images, we might just return the base64 or similar
  // But for the sake of text extraction to match our evaluateTender service:
  return "Image files are processed directly by AI vision models.";
}
