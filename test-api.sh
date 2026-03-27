#!/bin/bash
echo "Starting server in background..."
npm run start > server.log 2>&1 &
SERVER_PID=$!
sleep 5
echo "Server LOG:"
cat server.log

echo "Testing /api/health..."
curl -s http://localhost:5000/api/health

echo "Registering Employer..."
curl -s -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testemployer2","password":"password123","email":"test2@example.com","role":"employer"}'

kill $SERVER_PID || true
