import PyPDF2
from docx import Document
from pptx import Presentation
import io

async def parse_pdf(file_bytes: bytes) -> str:
    reader = PyPDF2.PdfReader(io.BytesIO(file_bytes))
    text = ""
    for page in reader.pages:
        text += page.extract_text() + "\n"
    return text

async def parse_docx(file_bytes: bytes) -> str:
    doc = Document(io.BytesIO(file_bytes))
    text = "\n".join([paragraph.text for paragraph in doc.paragraphs])
    return text

async def parse_pptx(file_bytes: bytes) -> str:
    prs = Presentation(io.BytesIO(file_bytes))
    text = ""
    for slide in prs.slides:
        for shape in slide.shapes:
            if hasattr(shape, "text"):
                text += shape.text + "\n"
    return text

async def extract_text(filename: str, file_bytes: bytes) -> str:
    if filename.endswith(".pdf"):
        return await parse_pdf(file_bytes)
    elif filename.endswith(".docx"):
        return await parse_docx(file_bytes)
    elif filename.endswith(".pptx"):
        return await parse_pptx(file_bytes)
    else:
        raise ValueError("Unsupported file format")
