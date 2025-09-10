
from fastapi import APIRouter, Depends, HTTPException
from app.routes.teacher import teacher_students_db

router = APIRouter(prefix="/student", tags=["student"])

@router.get('/dashboard/{student_id}')
def student_dashboard(student_id: str):
    # Search all teachers' students for this student_id
    for students in teacher_students_db.values():
        for student in students:
            if str(student.get('student_id') or student.get('StudentID') or student.get('ID')) == str(student_id):
                return {"student": student}
    return {"student": {}}
