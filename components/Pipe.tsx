
import React from 'react';
import { PIPE_WIDTH } from '../constants';

interface PipeProps {
  x: number;
  y: number;
  height: number;
  isTop: boolean;
}

const Pipe: React.FC<PipeProps> = ({ x, y, height, isTop }) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: PIPE_WIDTH,
        height: height,
      }}
      className="bg-green-600 border-4 border-black"
    >
      <div 
        style={{
          position: 'absolute',
          left: -8,
          width: PIPE_WIDTH + 16,
          height: 30,
          ...(isTop ? { bottom: -4 } : { top: -4 }),
        }}
        className="bg-green-600 border-4 border-black"
      />
    </div>
  );
};

export default Pipe;
