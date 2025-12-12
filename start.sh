#!/bin/bash

echo "Starting CA Answer Evaluator..."
echo ""

# Check if port 5173 is in use
if lsof -Pi :5173 -sTCP:LISTEN -t >/dev/null ; then
    echo "Port 5173 is already in use. Stopping existing process..."
    lsof -ti:5173 | xargs kill -9 2>/dev/null
    sleep 2
fi

echo "Starting development server..."
echo ""
echo "The app will be available at: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev

