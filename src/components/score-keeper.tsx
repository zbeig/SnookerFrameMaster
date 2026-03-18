"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlayerCard } from "@/components/player-card";

export function ScoreKeeper() {
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);

  const resetScores = () => {
    setPlayer1Score(0);
    setPlayer2Score(0);
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground font-headline">
            Snooker FrameMaster
          </h1>
          <Button onClick={resetScores}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Reset Frame
          </Button>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <PlayerCard
            playerName="Player 1"
            score={player1Score}
            onScore={(points) => setPlayer1Score((s) => s + points)}
            onFoul={(points) => setPlayer2Score((s) => s + points)}
          />
          <PlayerCard
            playerName="Player 2"
            score={player2Score}
            onScore={(points) => setPlayer2Score((s) => s + points)}
            onFoul={(points) => setPlayer1Score((s) => s + points)}
          />
        </main>
      </div>
    </div>
  );
}
