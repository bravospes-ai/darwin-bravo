
import React from 'react';
import { BIRD_SIZE, BIRD_LEFT } from '../constants';

interface BirdProps {
  birdPosition: number;
  rotation: number;
}

const Bird: React.FC<BirdProps> = ({ birdPosition, rotation }) => {
  return (
    <div
      className="bg-yellow-400 border-2 border-black rounded-full transition-transform duration-100 ease-linear"
      style={{
        position: 'absolute',
        top: birdPosition,
        left: BIRD_LEFT,
        width: BIRD_SIZE,
        height: BIRD_SIZE,
        transform: `rotate(${rotation}deg)`,
      }}
    />
  );
};

export default Bird;
