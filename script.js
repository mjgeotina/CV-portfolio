function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF('p', 'pt', 'a4');
  const container = document.querySelector('.cv-container');

  html2canvas(container, {
    scale: 2,
    backgroundColor: "#f4f6f8"
  }).then(canvas => {
    const imgData = canvas.toDataURL('image/png');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    let position = 0;
    let remainingHeight = pdfHeight;
    const pageHeight = pdf.internal.pageSize.getHeight();

    while (remainingHeight > 0) {
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
      remainingHeight -= pageHeight;
      position -= pageHeight;
      if (remainingHeight > 0) pdf.addPage();
    }

    pdf.save("MJ_Resume.pdf");
  });
}

function downloadWord() {
  const { Document, Packer, Paragraph } = window.docx;
  const doc = new Document({
    sections:[{children:[
      new Paragraph("MJ - Full Stack Developer"),
      new Paragraph("Email: mj@example.com | Phone: +63 912 345 6789 | Philippines"),
      new Paragraph("Professional Summary: Full Stack Developer experienced in .NET, C#, Angular, React, TypeScript, Azure Cloud, Graph API."),
      new Paragraph("Skills: .NET / C# 90%, Angular 92%, React 85%, TypeScript 90%, Azure Cloud 80%, Microsoft Graph API 75%"),
      new Paragraph("Work Experience: Full Stack Developer @ ABC Corp (2020-2023), Software Engineer @ XYZ Ltd (2018-2020)"),
      new Paragraph("Education: BSc Computer Science @ University A (2014-2018)"),
      new Paragraph("Projects: Portfolio Website, Task Manager App"),
      new Paragraph("Contact: Email: mj@example.com, Phone: +63 912 345 6789, Location: Philippines")
    ]}]
  });

  Packer.toBlob(doc).then(blob => saveAs(blob,"MJ_Resume.docx"));
}
