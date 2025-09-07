export const parsePDF = async (file) => {
  try {
    // Simple approach without workers
    const pdfjsLib = await import('pdfjs-dist');
    
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({
      data: arrayBuffer,
    }).promise;
    
    let text = '';
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      text += content.items.map(item => item.str).join(' ') + '\n';
    }
    
    return { content: text };
  } catch (error) {
    throw new Error('PDF parsing failed');
  }
};