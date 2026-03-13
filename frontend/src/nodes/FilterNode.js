import { Handle, Position } from "reactflow";

export const PromptNode = ({ id }) => {
  return (
    <div
      style={{
        width: 200,
        padding: 10,
        border: "1px solid #ccc",
        borderRadius: "10px",
        backgroundColor: "#e1f5fe"
      }}
    >
      <span>Prompt Node</span>

      <Handle
        type="target"
        position={Position.Left}
        id={'${id}-input'}
      />

      <Handle
        type="source"
        position={Position.Right}
        id={'${id}-output'}
      />
    </div>
  );
};