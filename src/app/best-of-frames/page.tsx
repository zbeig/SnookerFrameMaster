"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw, Trophy, Undo } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlayerCard } from "@/components/player-card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

export default function BestOfFramesPage() {
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);
  const [player1Name, setPlayer1Name] = useState("Player 1");
  const [player2Name, setPlayer2Name] = useState("Player 2");
  const [player1FramesWon, setPlayer1FramesWon] = useState(0);
  const [player2FramesWon, setPlayer2FramesWon] = useState(0);
  const [totalFrames, setTotalFrames] = useState(5);
  const [showWinnerDialog, setShowWinnerDialog] = useState(false);
  const [frameWinner, setFrameWinner] = useState<string | null>(null);
  const [matchWinner, setMatchWinner] = useState<string | null>(null);
  const [isSetupOpen, setIsSetupOpen] = useState(true);
  const [history, setHistory] = useState<{ p1Score: number; p2Score: number }[]>([]);

  const framesToWin = Math.ceil(totalFrames / 2);

  const addHistory = () => {
    setHistory((prev) => [...prev, { p1Score, p2Score }]);
  };

  const handleP1Score = (points: number) => {
    addHistory();
    setPlayer1Score((s) => s + points);
  };

  const handleP2Score = (points: number) => {
    addHistory();
    setPlayer2Score((s) => s + points);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const lastState = history[history.length - 1];
    setPlayer1Score(lastState.p1Score);
    setPlayer2Score(lastState.p2Score);
    setHistory(history.slice(0, -1));
  };

  const resetCurrentFrame = () => {
    setPlayer1Score(0);
    setPlayer2Score(0);
  };

  const startNewFrame = () => {
    resetCurrentFrame();
    setFrameWinner(null);
    setShowWinnerDialog(false);
    setHistory([]);
  };

  const handleEndFrame = (winner: "player1" | "player2") => {
    let newP1Frames = player1FramesWon;
    let newP2Frames = player2FramesWon;

    if (winner === "player1") {
      newP1Frames++;
      setPlayer1FramesWon(newP1Frames);
      setFrameWinner(player1Name);
    } else {
      newP2Frames++;
      setPlayer2FramesWon(newP2Frames);
      setFrameWinner(player2Name);
    }

    if (newP1Frames === framesToWin) {
      setMatchWinner(player1Name);
    } else if (newP2Frames === framesToWin) {
      setMatchWinner(player2Name);
    }

    setShowWinnerDialog(true);
  };
  
  const resetMatch = () => {
    resetCurrentFrame();
    setPlayer1FramesWon(0);
    setPlayer2FramesWon(0);
    setMatchWinner(null);
    setFrameWinner(null);
    setShowWinnerDialog(false);
    setIsSetupOpen(true);
    setHistory([]);
  };

  const handleNewMatch = () => {
    resetMatch();
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 mb-4">
          <div className="flex justify-start">
            <Button variant="ghost" asChild>
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Modes
              </Link>
            </Button>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground font-headline text-center">
            Best of {totalFrames}
          </h1>
          <div className="flex items-center gap-2 justify-end">
            <Button onClick={handleUndo} disabled={history.length === 0 || !!matchWinner}>
              <Undo className="mr-2 h-4 w-4" />
              Undo
            </Button>
            <Button onClick={handleNewMatch}>
              <RefreshCw className="mr-2 h-4 w-4" />
              New Match
            </Button>
          </div>
        </header>

        <div className="flex justify-center items-center gap-4 my-4">
            <div className="text-center">
                <div className="text-2xl font-bold">{player1Name}</div>
                <div className="text-5xl font-bold text-primary">{player1FramesWon}</div>
            </div>
            <div className="text-2xl font-bold">vs</div>
            <div className="text-center">
                <div className="text-2xl font-bold">{player2Name}</div>
                <div className="text-5xl font-bold text-primary">{player2FramesWon}</div>
            </div>
        </div>

        {matchWinner ? (
          <div className="text-center p-8">
            <Trophy className="mx-auto h-24 w-24 text-yellow-400" />
            <h2 className="text-4xl font-bold mt-4">Match Winner!</h2>
            <p className="text-3xl text-accent mt-2">{matchWinner}</p>
            <Button onClick={handleNewMatch} className="mt-8">
              Play Again
            </Button>
          </div>
        ) : (
          <>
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
            <div className="flex justify-center gap-4 mt-8">
                <Button variant="destructive" onClick={() => handleEndFrame("player1")}>
                    {player1Name} wins frame
                </Button>
                <Button variant="destructive" onClick={() => handleEndFrame("player2")}>
                    {player2Name} wins frame
                </Button>
            </div>
          </>
        )}
      </div>

      <Dialog open={showWinnerDialog && !matchWinner} onOpenChange={setShowWinnerDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Frame Over</DialogTitle>
            <DialogDescription>
              {frameWinner} won the frame!
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={startNewFrame}>Start Next Frame</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
       <Dialog open={isSetupOpen} onOpenChange={setIsSetupOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Setup Match</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <Label htmlFor="total-frames">Number of frames</Label>
            <Select value={String(totalFrames)} onValueChange={(v) => setTotalFrames(Number(v))}>
                <SelectTrigger id="total-frames">
                    <SelectValue placeholder="Select number of frames" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="3">Best of 3</SelectItem>
                    <SelectItem value="5">Best of 5</SelectItem>
                    <SelectItem value="7">Best of 7</SelectItem>
                    <SelectItem value="9">Best of 9</SelectItem>
                </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button onClick={() => setIsSetupOpen(false)}>Start Match</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  );
}
