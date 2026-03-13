import { Handle, Position } from "reactflow";

export const ImageNode = ({ id }) => {
  return (
    <div style={{ padding: 10, border: "1px solid black" }}>
      <span>Image Node</span>

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
};