# main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict
import networkx as nx

# Initialize FastAPI app
app = FastAPI()

# Add CORS middleware so React frontend can call backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Or ["http://localhost:3000"] if frontend runs on port 3000
    allow_methods=["*"],
    allow_headers=["*"],
)

# Define Node model
class Node(BaseModel):
    id: str
    type: str
    data: Dict
    position: Dict

# Define Edge model
class Edge(BaseModel):
    id: str
    source: str
    sourceHandle: str
    target: str
    targetHandle: str

# Define Pipeline model
class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

# Endpoint to parse pipeline
@app.post("/pipelines/parse")
def parse_pipeline(pipeline: Pipeline):
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)

    # Build directed graph to check for DAG
    G = nx.DiGraph()
    for node in pipeline.nodes:
        G.add_node(node.id)
    for edge in pipeline.edges:
        G.add_edge(edge.source, edge.target)

    is_dag = nx.is_directed_acyclic_graph(G)

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag
    }

# Optional root endpoint to test server
@app.get("/")
def root():
    return {"message": "VectorShift Backend Running!"}