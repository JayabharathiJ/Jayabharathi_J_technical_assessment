import { Handle, Position } from "reactflow";

export const APINode = ({ id }) => {
  return (
    <div style={{ padding: 10, border: "1px solid black" }}>
      <span>API Node</span>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
};