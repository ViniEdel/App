import { useState } from "react";

const moods = [
  { emoji: "😊", name: "Feliz", color: "text-secondary" },
  { emoji: "😌", name: "Tranquila", color: "text-primary" },
  { emoji: "😴", name: "Cansada", color: "text-muted-foreground" },
  { emoji: "😤", name: "Estressada", color: "text-accent" },
  { emoji: "😡", name: "Brava", color: "text-tertiary" },
  { emoji: "🥳", name: "Animada", color: "text-primary" },
]; 


export function MoodSelector() {
  const [selectedMood, setSelectedMood] = useState<string>("");

  return (
    <div className="flex flex-wrap gap-2">
      {moods.map((mood) => (
        <button
          key={mood.name}
          onClick={() => setSelectedMood(mood.name)}
          className={`
            flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium
            transition-all duration-300 hover:scale-105
            ${selectedMood === mood.name 
              ? 'bg-primary text-primary-foreground shadow-floating' 
              : 'bg-card hover:bg-muted border border-border'
            }
          `}
        >
          <span className="text-lg">{mood.emoji}</span>
          <span className={selectedMood === mood.name ? 'text-primary-foreground' : mood.color}>
            {mood.name}
          </span>
        </button>
      ))}
    </div>
  );
}