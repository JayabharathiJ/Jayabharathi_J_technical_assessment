import { useState } from 'react';
import { Handle, Position } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '');

  return (
    <div style={{ padding: 10, border: '1px solid #ccc', borderRadius: 5 }}>
      <div>
        <span>Text</span>
      </div>

      <div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-input`}
      />

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
      />
    </div>
  );
};