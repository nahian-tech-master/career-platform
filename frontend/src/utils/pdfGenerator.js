import html2pdf from 'html2pdf.js';
import { generateCVHTML } from './cvTemplates';

/**
 * Generate and download PDF from CV data
 */
export const generateCVPDF = async (cvData, template = 'modern', filename = 'CV.pdf') => {
  try {
    // Generate HTML from CV data and template
    const htmlContent = generateCVHTML(cvData, template);
    
    // Create a temporary container
    const container = document.createElement('div');
    container.innerHTML = htmlContent;
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    container.style.top = '-9999px';
    document.body.appendChild(container);

    // PDF generation options
    const options = {
      margin: [15, 15, 15, 15], // top, left, bottom, right in mm
      filename: filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2, 
        useCORS: true,
        letterRendering: true,
        allowTaint: false
      },
      jsPDF: { 
        unit: 'mm', 
        format: 'a4', 
        orientation: 'portrait',
        compress: true
      },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };

    // Generate and download PDF
    await html2pdf()
      .set(options)
      .from(container)
      .save();

    // Clean up temporary container
    document.body.removeChild(container);
    
    return { success: true, message: 'PDF generated successfully' };
    
  } catch (error) {
    console.error('PDF generation error:', error);
    return { 
      success: false, 
      error: 'Failed to generate PDF', 
      details: error.message 
    };
  }
};

/**
 * Generate PDF blob (for preview or custom handling)
 */
export const generateCVPDFBlob = async (cvData, template = 'modern') => {
  try {
    // Generate HTML from CV data and template
    const htmlContent = generateCVHTML(cvData, template);
    
    // Create a temporary container
    const container = document.createElement('div');
    container.innerHTML = htmlContent;
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    container.style.top = '-9999px';
    document.body.appendChild(container);

    // PDF generation options
    const options = {
      margin: [15, 15, 15, 15],
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2, 
        useCORS: true,
        letterRendering: true 
      },
      jsPDF: { 
        unit: 'mm', 
        format: 'a4', 
        orientation: 'portrait' 
      }
    };

    // Generate PDF blob
    const pdfBlob = await html2pdf()
      .set(options)
      .from(container)
      .outputPdf('blob');

    // Clean up temporary container
    document.body.removeChild(container);
    
    return { success: true, blob: pdfBlob };
    
  } catch (error) {
    console.error('PDF blob generation error:', error);
    return { 
      success: false, 
      error: 'Failed to generate PDF blob', 
      details: error.message 
    };
  }
};

/**
 * Preview CV in new window before PDF generation
 */
export const previewCV = (cvData, template = 'modern') => {
  try {
    const htmlContent = generateCVHTML(cvData, template);
    
    // Open new window with CV preview
    const previewWindow = window.open('', '_blank', 'width=800,height=1000,scrollbars=yes');
    previewWindow.document.write(htmlContent);
    previewWindow.document.close();
    
    return { success: true, message: 'Preview opened successfully' };
    
  } catch (error) {
    console.error('Preview error:', error);
    return { 
      success: false, 
      error: 'Failed to open preview', 
      details: error.message 
    };
  }
};

/**
 * Print CV directly (browser print dialog)
 */
export const printCV = (cvData, template = 'modern') => {
  try {
    const htmlContent = generateCVHTML(cvData, template);
    
    // Create print window
    const printWindow = window.open('', '_blank');
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    
    // Wait for content to load then print
    printWindow.onload = () => {
      printWindow.print();
      printWindow.close();
    };
    
    return { success: true, message: 'Print dialog opened' };
    
  } catch (error) {
    console.error('Print error:', error);
    return { 
      success: false, 
      error: 'Failed to print CV', 
      details: error.message 
    };
  }
};

/**
 * Validate CV data before PDF generation
 */
export const validateCVData = (cvData) => {
  const errors = [];
  
  if (!cvData.personalInfo?.fullName) {
    errors.push('Full name is required');
  }
  
  if (!cvData.personalInfo?.email) {
    errors.push('Email is required');
  }
  
  if (!cvData.skills || cvData.skills.length === 0) {
    errors.push('At least one skill is required');
  }
  
  if (errors.length > 0) {
    return { valid: false, errors };
  }
  
  return { valid: true };
};

/**
 * Get estimated PDF file size
 */
export const getEstimatedPDFSize = (cvData) => {
  const contentLength = JSON.stringify(cvData).length;
  const estimatedKB = Math.ceil(contentLength / 100); // Rough estimate
  
  if (estimatedKB < 500) return 'Small (~200-500 KB)';
  if (estimatedKB < 1000) return 'Medium (~500KB-1MB)';
  return 'Large (~1MB+)';
};
