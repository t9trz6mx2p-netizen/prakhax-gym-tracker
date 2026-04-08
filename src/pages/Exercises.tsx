import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Info } from "lucide-react";

const Exercises = () => {
  const [search, setSearch] = useState("");
  
  const exercises = [
    { name: "Bench Press", muscle: "Chest", category: "Strength" },
    { name: "Squat", muscle: "Legs", category: "Strength" },
    { name: "Deadlift", muscle: "Back", category: "Strength" },
    { name: "Pull Up", muscle: "Back", category: "Bodyweight" },
    { name: "Overhead Press", muscle: "Shoulders", category: "Strength" },
    { name: "Bicep Curl", muscle: "Arms", category: "Strength" },
    { name: "Tricep Extension", muscle: "Arms", category: "Strength" },
    { name: "Plank", muscle: "Core", category: "Bodyweight" },
  ];

  const filteredExercises = exercises.filter(ex => 
    ex.name.toLowerCase().includes(search.toLowerCase()) ||
    ex.muscle.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold">Exercise Library</h1>
        <p className="text-muted-foreground">Browse exercises and learn proper form.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input 
          placeholder="Search exercises or muscle groups..." 
          className="pl-10 h-12 rounded-xl border-none shadow-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {filteredExercises.map((ex) => (
          <Card key={ex.name} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="font-bold">{ex.name}</h3>
                <div className="flex gap-2">
                  <Badge variant="outline" className="text-[10px] uppercase tracking-wider">{ex.muscle}</Badge>
                  <Badge variant="secondary" className="text-[10px] uppercase tracking-wider">{ex.category}</Badge>
                </div>
              </div>
              <button className="p-2 text-muted-foreground hover:text-primary transition-colors">
                <Info className="w-5 h-5" />
              </button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Exercises;