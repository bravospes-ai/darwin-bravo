import React, { useState, useEffect, useCallback, useRef } from 'react';
import Bird from './components/Bird';
import Pipe from './components/Pipe';
import StartScreen from './components/StartScreen';
import GameOverScreen from './components/GameOverScreen';
import QuizScreen from './components/QuizScreen';
import CongratulationsScreen from './components/CongratulationsScreen';
import FailureScreen from './components/FailureScreen';
import { GameState, Pipe as PipeType, QuizQuestion } from './types';
import { quizData } from './quizData';
import {
  GAME_WIDTH,
  GAME_HEIGHT,
  BIRD_SIZE,
  BIRD_LEFT,
  GRAVITY,
  JUMP_STRENGTH,
  PIPE_WIDTH,
  PIPE_GAP,
  PIPE_SPEED,
  PIPE_SPAWN_INTERVAL,
} from './constants';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Start);
  const [birdPosition, setBirdPosition] = useState<number>(GAME_HEIGHT / 2 - BIRD_SIZE / 2);
  const [birdVelocity, setBirdVelocity] = useState<number>(0);
  const [pipes, setPipes] = useState<PipeType[]>([]);
  const [score, setScore] = useState<number>(0);
  const [currentQuestion, setCurrentQuestion] = useState<QuizQuestion | null>(null);

  const gameLoopRef = useRef<number | null>(null);
  const pipeSpawnerRef = useRef<number | null>(null);

  const resetGame = useCallback(() => {
    setGameState(GameState.Start);
    setBirdPosition(GAME_HEIGHT / 2 - BIRD_SIZE / 2);
    setBirdVelocity(0);
    setPipes([]);
    setScore(0);
    setCurrentQuestion(null);
  }, []);

  const startGame = useCallback(() => {
    if (gameState === GameState.Playing) return;
    resetGame();
    setGameState(GameState.Playing);
    setBirdVelocity(JUMP_STRENGTH);
  }, [gameState, resetGame]);

  const handleUserAction = useCallback(() => {
    if (gameState === GameState.Playing) {
      setBirdVelocity(JUMP_STRENGTH);
    } else if (gameState === GameState.Start) {
      startGame();
    }
  }, [gameState, startGame]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        handleUserAction();
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleUserAction]);

  const spawnPipe = useCallback(() => {
    const gapY = Math.floor(Math.random() * (GAME_HEIGHT - PIPE_GAP - 150)) + 75;
    setPipes((prevPipes) => [
      ...prevPipes,
      { x: GAME_WIDTH, gapY, scored: false },
    ]);
  }, []);
  
  useEffect(() => {
    if (gameState === GameState.Playing) {
      pipeSpawnerRef.current = window.setInterval(spawnPipe, PIPE_SPAWN_INTERVAL);
    } else {
      if(pipeSpawnerRef.current) clearInterval(pipeSpawnerRef.current);
    }
    return () => {
      if(pipeSpawnerRef.current) clearInterval(pipeSpawnerRef.current);
    };
  }, [gameState, spawnPipe]);

  const gameLoop = useCallback(() => {
    if (gameState !== GameState.Playing) return;

    // Bird physics
    setBirdVelocity((v) => v + GRAVITY);
    setBirdPosition((p) => p + birdVelocity);

    // Pipe logic
    let newScore = score;
    const updatedPipes = pipes
      .map((pipe) => {
        const newX = pipe.x - PIPE_SPEED;
        if (!pipe.scored && newX + PIPE_WIDTH < BIRD_LEFT) {
          newScore++;
          return { ...pipe, x: newX, scored: true };
        }
        return { ...pipe, x: newX };
      })
      .filter((pipe) => pipe.x > -PIPE_WIDTH);
    
    setPipes(updatedPipes);
    setScore(newScore);

    // Collision detection
    let isGameOver = false;
    // Ground collision
    if (birdPosition > GAME_HEIGHT - BIRD_SIZE) {
      isGameOver = true;
    }
    // Sky collision (prevents flying over pipes)
    if (birdPosition < 0) {
      setBirdPosition(0);
      setBirdVelocity(0);
    }
    
    // Pipe collision
    for (const pipe of pipes) {
      const birdRight = BIRD_LEFT + BIRD_SIZE;
      const pipeRight = pipe.x + PIPE_WIDTH;

      if (
        birdRight > pipe.x &&
        BIRD_LEFT < pipeRight
      ) {
        const birdBottom = birdPosition + BIRD_SIZE;
        const topPipeBottom = pipe.gapY;
        const bottomPipeTop = pipe.gapY + PIPE_GAP;

        if (birdPosition < topPipeBottom || birdBottom > bottomPipeTop) {
          isGameOver = true;
          break;
        }
      }
    }

    if (isGameOver) {
      if (score >= 1 && score <= 30) {
        const randomQuestion = quizData[Math.floor(Math.random() * quizData.length)];
        setCurrentQuestion(randomQuestion);
        setGameState(GameState.Quiz);
      } else {
        setGameState(GameState.GameOver);
      }
    } else {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    }
  }, [birdPosition, birdVelocity, gameState, pipes, score]);

  useEffect(() => {
    if (gameState === GameState.Playing) {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    } else {
      if(gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    }
    return () => {
      if(gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [gameState, gameLoop]);

  const handleAnswer = (answer: string) => {
    if (answer === currentQuestion?.correctAnswer) {
      setGameState(GameState.QuizCorrect);
    } else {
      setGameState(GameState.QuizIncorrect);
    }
  };

  const birdRotation = Math.min(Math.max(-25, birdVelocity * 3), 90);

  return (
    <div
      className="relative bg-cyan-400 overflow-hidden border-8 border-black select-none"
      style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
      onClick={handleUserAction}
    >
      {gameState === GameState.Start && <StartScreen onStart={startGame} />}
      {gameState === GameState.GameOver && <GameOverScreen score={score} onRestart={resetGame} />}
      {gameState === GameState.Quiz && currentQuestion && (
        <QuizScreen score={score} question={currentQuestion} onAnswer={handleAnswer} />
      )}
      {gameState === GameState.QuizCorrect && <CongratulationsScreen onRestart={resetGame} />}
      {gameState === GameState.QuizIncorrect && <FailureScreen onRestart={resetGame} />}
      
      {pipes.map((pipe, index) => (
        <React.Fragment key={index}>
          {/* Top Pipe */}
          <Pipe x={pipe.x} y={0} height={pipe.gapY} isTop={true} />
          {/* Bottom Pipe */}
          <Pipe x={pipe.x} y={pipe.gapY + PIPE_GAP} height={GAME_HEIGHT - pipe.gapY - PIPE_GAP} isTop={false} />
        </React.Fragment>
      ))}

      <Bird birdPosition={birdPosition} rotation={birdRotation}/>

      {gameState === GameState.Playing && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 text-5xl text-white font-bold z-20 text-shadow">
          {score}
        </div>
      )}

      {/* Ground */}
      <div 
        className="absolute bottom-0 left-0 w-full h-4 bg-green-800 border-t-4 border-black z-10" 
      />
    </div>
  );
};

export default App;