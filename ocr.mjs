import { createWorker } from 'tesseract.js';
import screenshot from 'screenshot-desktop';

let worker = null;

export async function captureScreenText() {
    try {
        console.log('[OCR] Capturing screen...');
        
        // Capture screenshot
        const img = await screenshot();
        console.log(`[OCR] Image captured, size: ${img.length} bytes`);
        
        // Initialize Tesseract worker if not already done
        if (!worker) {
            console.log('[OCR] Initializing Tesseract worker...');
            worker = await createWorker('eng');
        }
        
        // Perform OCR
        console.log('[OCR] Starting OCR...');
        const { data: { text } } = await worker.recognize(img);
        
        console.log(`[OCR] Extracted ${text.length} characters`);
        
        if (text.trim().length === 0) {
            console.log('[OCR] No text detected on screen');
            return { text: 'No text detected on screen', success: false };
        }
        
        return { text: text.trim(), success: true };
        
    } catch (error) {
        console.error('[OCR] Error:', error);
        return { text: `Error capturing screen: ${error.message}`, success: false };
    }
}

export async function cleanupWorker() {
    if (worker) {
        await worker.terminate();
        worker = null;
        console.log('[OCR] Worker terminated');
    }
}
