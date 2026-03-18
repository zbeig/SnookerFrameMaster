"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlayerCard } from "@/components/player-card";

export function ScoreKeeper() {
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);
  const [player1Name, setPlayer1Name] = useState("Player 1");
  const [player2Name, setPlayer2Name] = useState("Player 2");

  const resetScores = () => {
    setPlayer1Score(0);
    setPlayer2Score(0);
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <Button variant="ghost" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Modes
            </Link>
          </Button>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground font-headline">
            Single Frame
          </h1>
          <Button onClick={resetScores}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Reset Frame
          </Button>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <PlayerCard
            playerName={player1Name}
            onPlayerNameChange={setPlayer1Name}
            score={player1Score}
            onScore={(points) => setPlayer1Score((s) => s + points)}
            onFoul={(points) => setPlayer2Score((s) => s + points)}
          />
          <PlayerCard
            playerName={player2Name}
            onPlayerNameChange={setPlayer2Name}
            score={player2Score}
            onScore={(points) => setPlayer2Score((s) => s + points)}
            onFoul={(points) => setPlayer1Score((s) => s + points)}
          />
        </main>
      </div>
    </div>
  );
}
