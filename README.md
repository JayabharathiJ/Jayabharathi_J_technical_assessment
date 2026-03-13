VectorShift Frontend Assessment

Project Overview

This project implements a pipeline builder UI using ReactFlow.
Users can drag and drop nodes, connect them, and submit the pipeline to a FastAPI backend for validation.

Features

* Drag and drop pipeline builder
* Multiple custom nodes (PromptNode, ImageNode, DelayNode, APINode)
* Dynamic TextNode with variable detection ({{variable}})
* Pipeline submission to backend API
* Backend checks node count, edge count, and DAG structure

Tech Stack

Frontend:

- React
- ReactFlow
- Zustand

Backend:

- FastAPI
- NetworkX

How to Run the Project

Run Backend

cd backend
pip install -r requirements.txt
uvicorn main:app --reload

Backend runs at:
http://127.0.0.1:8000

Run Frontend

cd frontend
npm install
npm start

Frontend runs at:
http://localhost:3000

Backend API

POST /pipelines/parse

Example Response:

Nodes: 4
Edges: 3
Is DAG: true

Author

Jayabharathi J