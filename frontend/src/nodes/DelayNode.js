import { Handle, Position } from "reactflow";

export const DelayNode = ({ id }) => {
  return (
    <div style={{ padding: 10, border: "1px solid black" }}>
      <span>Delay Node</span>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
};