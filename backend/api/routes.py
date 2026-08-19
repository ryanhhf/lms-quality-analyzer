from fastapi import APIRouter, UploadFile, File, HTTPException, BackgroundTasks
import uuid
import asyncio

from services.parsers import extract_text
from services.readability import analyze_readability
from services.structural import analyze_structure
from services.duplication import analyze_duplication

router = APIRouter()

# In-memory storage for status and reports
tasks_db = {}
reports_db = {}

async def process_document(task_id: str, filename: str, file_bytes: bytes):
    try:
        tasks_db[task_id]["status"] = "extracting_text"
        text = await extract_text(filename, file_bytes)
        
        tasks_db[task_id]["status"] = "analyzing"
        readability_results = analyze_readability(text)
        structural_results = analyze_structure(text, filename)
        duplication_results = analyze_duplication(text) # In a real app we'd pass history
        
        report = {
            "task_id": task_id,
            "filename": filename,
            "readability": readability_results,
            "structure": structural_results,
            "duplication": duplication_results,
            "text_preview": text[:500] + "..." if len(text) > 500 else text
        }
        
        reports_db[task_id] = report
        tasks_db[task_id]["status"] = "completed"
        
    except Exception as e:
        tasks_db[task_id]["status"] = f"failed: {str(e)}"

@router.post("/upload")
async def upload_document(background_tasks: BackgroundTasks, file: UploadFile = File(...)):
    if not file.filename.endswith(('.pdf', '.docx', '.pptx')):
        raise HTTPException(status_code=400, detail="Invalid file type. Only PDF, DOCX, and PPTX are supported.")
    
    file_bytes = await file.read()
    task_id = str(uuid.uuid4())
    
    tasks_db[task_id] = {"status": "processing", "filename": file.filename}
    
    # Kick off asynchronous parsing and analysis task
    background_tasks.add_task(process_document, task_id, file.filename, file_bytes)
    
    return {"task_id": task_id, "message": "Document uploaded successfully. Analysis started."}

@router.get("/status/{task_id}")
async def get_status(task_id: str):
    if task_id not in tasks_db:
        raise HTTPException(status_code=404, detail="Task not found")
    return tasks_db[task_id]

@router.get("/report/{task_id}")
async def get_report(task_id: str):
    if task_id not in reports_db:
        if task_id in tasks_db:
            return {"status": tasks_db[task_id]["status"]}
        raise HTTPException(status_code=404, detail="Report not found")
    
    return reports_db[task_id]
