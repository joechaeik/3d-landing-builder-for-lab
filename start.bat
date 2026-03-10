@echo off
echo Starting Backend...
start cmd /k "cd backend && python -m uvicorn main:app --reload"

echo Starting Frontend...
start cmd /k "cd frontend && npm.cmd run dev"

echo Both services have been started!
