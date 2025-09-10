from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
import pandas as pd
from typing import List

router = APIRouter(prefix="/teacher", tags=["teacher"])

# In-memory storage for students per teacher (keyed by teacher email)
teacher_students_db = {}

@router.post('/upload')
def upload_csv(file: UploadFile = File(...), user_email: str = Depends(lambda: "demo@teacher.com")):
    # In real app, get user_email from JWT token
    try:
        contents = file.file.read()
        df = pd.read_csv(pd.compat.StringIO(contents.decode('utf-8')))
        # Add a fake risk prediction if not present
        if 'Status' not in df.columns:
            df['Status'] = ['At Risk' if i % 2 == 0 else 'Safe' for i in range(len(df))]
        students = df.to_dict(orient='records')
        teacher_students_db[user_email] = students
        return {"message": "CSV uploaded", "count": len(students)}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"CSV processing error: {str(e)}")

@router.get('/dashboard')
def teacher_dashboard(user_email: str = Depends(lambda: "demo@teacher.com")):
    # In real app, get user_email from JWT token
    students = teacher_students_db.get(user_email)
    if students is None or len(students) == 0:
        return {"students": [], "message": "Please import a CSV file first."}
    return {"students": students}
