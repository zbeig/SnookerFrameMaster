"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw, Undo } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlayerCard } from "@/components/player-card";

export function ScoreKeeper() {
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);
  const [player1Name, setPlayer1Name] = useState("Player 1");
  const [player2Name, setPlayer2Name] = useState("Player 2");
  const [history, setHistory] = useState<{ p1Score: number; p2Score: number }[]>([]);

  const addHistory = () => {
    setHistory((prev) => [...prev, { p1Score: player1Score, p2Score: player2Score }]);
  };

  const handleP1Score = (points: number) => {
    addHistory();
    setPlayer1Score((s) => s + points);
  };

  const handleP2Score = (points: number) => {
    addHistory();
    setPlayer2Score((s) => s + points);
  };

  const resetScores = () => {
    setPlayer1Score(0);
    setPlayer2Score(0);
    setHistory([]);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const lastState = history[history.length - 1];
    setPlayer1Score(lastState.p1Score);
    setPlayer2Score(lastState.p2Score);
    setHistory(history.slice(0, -1));
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 mb-8">
          <div className="flex justify-start">
            <Button variant="ghost" asChild>
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Modes
              </Link>
            </Button>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground font-headline text-center">
            Single Frame
          </h1>
          <div className="flex items-center gap-2 justify-end">
            <Button onClick={handleUndo} disabled={history.length === 0}>
              <Undo className="mr-2 h-4 w-4" />
              Undo
            </Button>
            <Button onClick={resetScores}>
              <RefreshCw className="mr-2 h-4 w-4" />
              Reset Frame
            </Button>
          </div>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <PlayerCard
            playerName={player1Name}
            onPlayerNameChange={setPlayer1Name}
            score={player1Score}
            onScore={handleP1Score}
            onFoul={handleP2Score}
          />
          <PlayerCard
            playerName={player2Name}
            onPlayerNameChange={setPlayer2Name}
            score={player2Score}
            onScore={handleP2Score}
            onFoul={handleP1Score}
          />
        </main>
      </div>
    </div>
  );
}
