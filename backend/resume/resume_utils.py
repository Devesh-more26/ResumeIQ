import fitz
from docx import Document
from io import BytesIO


def extract_resume_text(file):

    file_bytes = file.read()
    filename = file.name.lower()

    if filename.endswith(".pdf"):

        pdf = fitz.open(
            stream=file_bytes,
            filetype="pdf"
        )

        text = ""

        for page in pdf:
            text += page.get_text()

        pdf.close()

        return text

    elif filename.endswith(".docx"):

        document = Document(BytesIO(file_bytes))

        text = "\n".join(
            paragraph.text
            for paragraph in document.paragraphs
        )
        
        return text

    else:
        raise ValueError("Only PDF and DOCX files are supported.")