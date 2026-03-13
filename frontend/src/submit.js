import { useReactFlow } from "reactflow";

export const submitPipeline = async (nodes, edges) => {
  try {
    const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        nodes: nodes,
        edges: edges
      })
    });

    const data = await response.json();

    alert(
      "Nodes: " + data.num_nodes +
      "\nEdges: " + data.num_edges +
      "\nIs DAG: " + data.is_dag
    );

  } catch (error) {
    console.error("Error submitting pipeline:", error);
  }
};

export const SubmitButton = () => {
  const { getNodes, getEdges } = useReactFlow();

  const handleSubmit = () => {
    const nodes = getNodes();
    const edges = getEdges();
    submitPipeline(nodes, edges);
  };

  return (
    <div style={{ padding: "10px" }}>
      <button onClick={handleSubmit}>Submit Pipeline</button>
    </div>
  );
};