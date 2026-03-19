"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw, UserPlus, Trophy, Users, Undo } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlayerCard } from "@/components/player-card";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";

type Player = { name: string; wins: number };
type Match = { player1Index: number; player2Index: number; winnerIndex: number | null };

export default function RoundRobinPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [newPlayerName, setNewPlayerName] = useState("");
  const [matches, setMatches] = useState<Match[]>([]);
  const [currentMatchIndex, setCurrentMatchIndex] = useState<number | null>(null);
  const [tournamentStarted, setTournamentStarted] = useState(false);
  const [tournamentWinner, setTournamentWinner] = useState<string|null>(null);
  
  const [finalMatch, setFinalMatch] = useState<{player1: Player, player2: Player} | null>(null);

  const [p1Score, setP1Score] = useState(0);
  const [p2Score, setP2Score] = useState(0);
  const [history, setHistory] = useState<{ p1Score: number; p2Score: number }[]>([]);

  const addHistory = () => {
    setHistory((prev) => [...prev, { p1Score, p2Score }]);
  };
  const handleP1Score = (points: number) => {
    addHistory();
    setP1Score((s) => s + points);
  };
  const handleP2Score = (points: number) => {
    addHistory();
    setP2Score((s) => s + points);
  };
  const handleUndo = () => {
    if (history.length === 0) return;
    const lastState = history[history.length - 1];
    setP1Score(lastState.p1Score);
    setP2Score(lastState.p2Score);
    setHistory(history.slice(0, -1));
  };

  const addPlayer = () => {
    if (newPlayerName.trim() && !players.find(p => p.name === newPlayerName.trim())) {
      setPlayers([...players, { name: newPlayerName.trim(), wins: 0 }]);
      setNewPlayerName("");
    }
  };
  
  const startTournament = () => {
    if (players.length < 2) return;
    const newMatches: Match[] = [];
    for (let i = 0; i < players.length; i++) {
      for (let j = i + 1; j < players.length; j++) {
        newMatches.push({ player1Index: i, player2Index: j, winnerIndex: null });
      }
    }
    setMatches(newMatches);
    setCurrentMatchIndex(0);
    setTournamentStarted(true);
    setTournamentWinner(null);
    setFinalMatch(null);
    setPlayers(players.map(p => ({...p, wins: 0})));
    setHistory([]);
  };
  
  const handleFinalWin = (winnerName: string) => {
    setTournamentWinner(winnerName);
    setFinalMatch(null);
    setHistory([]);
  }

  const handleMatchWin = (winnerIndex: number) => {
    if(currentMatchIndex === null) return;
    
    const updatedPlayers = [...players];
    updatedPlayers[winnerIndex].wins++;
    setPlayers(updatedPlayers);

    const updatedMatches = [...matches];
    updatedMatches[currentMatchIndex].winnerIndex = winnerIndex;
    setMatches(updatedMatches);

    setP1Score(0);
    setP2Score(0);
    setHistory([]);

    const nextMatchIndex = currentMatchIndex + 1;
    if (nextMatchIndex < matches.length) {
      setCurrentMatchIndex(nextMatchIndex);
    } else {
      const sortedPlayers = [...updatedPlayers].sort((a, b) => b.wins - a.wins);
      if (sortedPlayers.length >= 2) {
          setFinalMatch({ player1: sortedPlayers[0], player2: sortedPlayers[1] });
      } else {
          setTournamentWinner(sortedPlayers.length > 0 ? sortedPlayers[0].name : "Nobody wins");
      }
      setCurrentMatchIndex(null);
    }
  };
  
  const resetTournament = () => {
      setPlayers([]);
      setMatches([]);
      setCurrentMatchIndex(null);
      setTournamentStarted(false);
      setTournamentWinner(null);
      setFinalMatch(null);
      setP1Score(0);
      setP2Score(0);
      setHistory([]);
  };

  const currentMatch = currentMatchIndex !== null ? matches[currentMatchIndex] : null;
  const p1_rr = currentMatch ? players[currentMatch.player1Index] : null;
  const p2_rr = currentMatch ? players[currentMatch.player2Index] : null;

  if (tournamentWinner) {
      return (
        <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
            <div className="text-center p-8">
                <Trophy className="mx-auto h-24 w-24 text-yellow-400" />
                <h2 className="text-4xl font-bold mt-4">Tournament Winner!</h2>
                <p className="text-3xl text-accent mt-2">{tournamentWinner}</p>
                <Button onClick={resetTournament} className="mt-8">
                Start New Tournament
                </Button>
            </div>
        </div>
      )
  }

  if (!tournamentStarted) {
    return (
      <div className="min-h-screen bg-background text-foreground p-4 sm:p-6 md:p-8">
        <div className="max-w-md mx-auto">
            <header className="flex justify-between items-center mb-8">
                <Button variant="ghost" asChild>
                    <Link href="/">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                    </Link>
                </Button>
                <h1 className="text-3xl font-bold font-headline">Setup Tournament</h1>
                <div></div>
            </header>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Users /> Players</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mb-4">
                <Input
                  value={newPlayerName}
                  onChange={(e) => setNewPlayerName(e.target.value)}
                  placeholder="Enter player name"
                  onKeyDown={(e) => e.key === 'Enter' && addPlayer()}
                />
                <Button onClick={addPlayer}><UserPlus className="mr-2"/> Add</Button>
              </div>
              <div className="space-y-2">
                {players.map((p) => (
                  <div key={p.name} className="flex items-center justify-between bg-muted p-2 rounded-md">
                    <span>{p.name}</span>
                    <Button variant="ghost" size="sm" onClick={() => setPlayers(players.filter(pl => pl.name !== p.name))}>Remove</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Button onClick={startTournament} disabled={players.length < 2} className="w-full mt-4">
            Start Tournament
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-4 sm:p-6 md:p-8">
        <div className="max-w-7xl mx-auto">
            <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 mb-4">
                <div className="flex justify-start">
                    <Button variant="ghost" asChild>
                        <Link href="/">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back
                        </Link>
                    </Button>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-foreground font-headline text-center">
                    Round Robin
                </h1>
                <div className="flex items-center gap-2 justify-end">
                    <Button onClick={handleUndo} disabled={history.length === 0 || (!currentMatch && !finalMatch)}>
                        <Undo className="mr-2 h-4 w-4" />
                        Undo
                    </Button>
                    <Button onClick={resetTournament}>
                        <RefreshCw className="mr-2 h-4 w-4" />
                        New Tournament
                    </Button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    {finalMatch ? (
                        <div>
                             <h2 className="text-2xl font-bold text-center mb-4 text-primary">
                                Final Match!
                            </h2>
                            <main className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <PlayerCard
                                    playerName={finalMatch.player1.name}
                                    score={p1Score}
                                    onScore={handleP1Score}
                                    onFoul={handleP2Score}
                                />
                                <PlayerCard
                                    playerName={finalMatch.player2.name}
                                    score={p2Score}
                                    onScore={handleP2Score}
                                    onFoul={handleP1Score}
                                />
                            </main>
                             <div className="flex justify-center gap-4 mt-8">
                                <Button variant="destructive" onClick={() => handleFinalWin(finalMatch.player1.name)}>
                                    {finalMatch.player1.name} wins tournament!
                                </Button>
                                <Button variant="destructive" onClick={() => handleFinalWin(finalMatch.player2.name)}>
                                    {finalMatch.player2.name} wins tournament!
                                </Button>
                            </div>
                        </div>
                    ) : currentMatch && p1_rr && p2_rr ? (
                        <div>
                             <h2 className="text-2xl font-bold text-center mb-4">
                                Match {currentMatchIndex! + 1} of {matches.length}: {p1_rr.name} vs {p2_rr.name}
                            </h2>
                            <main className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <PlayerCard
                                    playerName={p1_rr.name}
                                    score={p1Score}
                                    onScore={handleP1Score}
                                    onFoul={handleP2Score}
                                />
                                <PlayerCard
                                    playerName={p2_rr.name}
                                    score={p2Score}
                                    onScore={handleP2Score}
                                    onFoul={handleP1Score}
                                />
                            </main>
                             <div className="flex justify-center gap-4 mt-8">
                                <Button variant="destructive" onClick={() => handleMatchWin(currentMatch.player1Index)}>
                                    {p1_rr.name} wins frame
                                </Button>
                                <Button variant="destructive" onClick={() => handleMatchWin(currentMatch.player2Index)}>
                                    {p2_rr.name} wins frame
                                </Button>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center p-8">
                            <h2 className="text-2xl">Calculating final match...</h2>
                        </div>
                    )}
                </div>
                <div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Standings</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Player</TableHead>
                                        <TableHead className="text-right">Wins</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {[...players].sort((a,b) => b.wins - a.wins).map(player => (
                                        <TableRow key={player.name}>
                                            <TableCell>{player.name}</TableCell>
                                            <TableCell className="text-right">{player.wins}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    </div>
  );
}
