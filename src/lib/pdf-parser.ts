import fs from 'fs';
import path from 'path';
import pdf from 'pdf-parse';

/**
 * Extracts text content from a PDF file located in the public directory.
 * @param localPath - The path to the PDF file relative to the `public` folder.
 * @returns The extracted text content of the PDF.
 * @throws An error if the file cannot be found or parsed.
 */
export async function extractTextFromPdf(localPath: string): Promise<string> {
  const filePath = path.resolve('./public', localPath.startsWith('/') ? localPath.substring(1) : localPath);
  
  if (!fs.existsSync(filePath)) {
    throw new Error(`PDF file not found at: ${filePath}`);
  }

  const dataBuffer = fs.readFileSync(filePath);
  const data = await pdf(dataBuffer);
  return data.text;
}
