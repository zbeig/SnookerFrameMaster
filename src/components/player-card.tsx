"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";

type PlayerCardProps = {
  playerName: string;
  onPlayerNameChange?: (name: string) => void;
  score: number;
  onScore: (points: number) => void;
  onFoul: (points: number) => void;
};

const ballPoints = [
  { value: 1, color: "bg-red-600 hover:bg-red-700", textColor: "text-white" },
  { value: 2, color: "bg-yellow-400 hover:bg-yellow-500", textColor: "text-black" },
  { value: 3, color: "bg-green-600 hover:bg-green-700", textColor: "text-white" },
  { value: 4, color: "bg-amber-800 hover:bg-amber-900", textColor: "text-white" },
  { value: 5, color: "bg-blue-600 hover:bg-blue-700", textColor: "text-white" },
  { value: 6, color: "bg-pink-500 hover:bg-pink-600", textColor: "text-white" },
  { value: 7, color: "bg-gray-900 hover:bg-black border border-gray-700", textColor: "text-white" },
];

const foulPoints = [4, 5, 6, 7];

export function PlayerCard({
  playerName,
  onPlayerNameChange,
  score,
  onScore,
  onFoul,
}: PlayerCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  
  const isNameEditable = !!onPlayerNameChange;

  const handleNameSubmit = (newName: string) => {
    if (onPlayerNameChange && newName.trim() && newName.trim() !== playerName) {
      onPlayerNameChange(newName.trim());
    }
    setIsEditing(false);
  };

  const handleTitleClick = () => {
    if (isNameEditable) {
        setIsEditing(true);
    }
  }

  return (
    <Card className="bg-card border-border shadow-lg overflow-hidden">
      <CardHeader className="text-center space-y-4">
        {isEditing && isNameEditable ? (
          <Input
            defaultValue={playerName}
            onBlur={(e) => handleNameSubmit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleNameSubmit(e.currentTarget.value);
              }
              if (e.key === "Escape") {
                setIsEditing(false);
              }
            }}
            autoFocus
            className="text-2xl font-semibold text-primary font-headline text-center"
          />
        ) : (
          <CardTitle
            className={`text-2xl font-semibold text-primary font-headline ${isNameEditable ? 'cursor-pointer' : ''}`}
            onClick={handleTitleClick}
          >
            {playerName}
          </CardTitle>
        )}
        <p className="text-8xl font-bold text-accent transition-all duration-300">
          {score}
        </p>
      </CardHeader>
      <CardContent className="space-y-6 pt-4">
        <div>
          <h3 className="text-lg font-medium mb-4 text-center text-muted-foreground">Add Score</h3>
          <div className="grid grid-cols-3 gap-2">
            {ballPoints.map((ball) => (
              <Button
                key={`score-${ball.value}`}
                onClick={() => onScore(ball.value)}
                className={`h-16 text-2xl font-bold ${ball.color} ${ball.textColor}`}
              >
                {ball.value}
              </Button>
            ))}
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-medium mb-4 text-center text-muted-foreground">Award Foul to Opponent</h3>
          <div className="grid grid-cols-4 gap-2">
            {foulPoints.map((points) => (
              <Button
                key={`foul-${points}`}
                variant="outline"
                onClick={() => onFoul(points)}
                className="h-16 text-2xl font-bold"
              >
                {points}
              </Button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
