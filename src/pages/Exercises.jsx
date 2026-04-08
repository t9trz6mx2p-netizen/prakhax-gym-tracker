import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Info, Dumbbell } from "lucide-react";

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
    <div className="space-y-8 animate-in fade-in duration-700 text-center">
      <div className="flex flex-col items-center space-y-2">
        <div className="p-3 rounded-full bg-accent/10 text-accent mb-2">
          <Dumbbell className="w-8 h-8" />
        </div>
        <h1 className="text-4xl font-black text-primary">Exercise Library</h1>
        <p className="text-muted-foreground italic">Explore techniques and improve your performance.</p>
      </div>

      <div className="relative max-w-xl mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-accent w-5 h-5" />
        <Input 
          placeholder="Search exercises..." 
          className="pl-12 h-14 rounded-full border-2 border-accent/20 focus:border-accent shadow-lg text-lg text-center"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {filteredExercises.map((ex) => (
          <Card key={ex.name} className="overflow-hidden border-2 border-accent/10 shadow-lg hover:border-accent hover:shadow-2xl transition-all bg-white dark:bg-slate-900">
            <CardContent className="p-8 flex flex-col items-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                <Dumbbell className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="font-black text-2xl text-primary">{ex.name}</h3>
                <div className="flex justify-center gap-3">
                  <Badge variant="outline" className="border-accent text-accent font-bold px-3 py-1 uppercase tracking-widest text-[10px]">
                    {ex.muscle}
                  </Badge>
                  <Badge className="bg-primary text-primary-foreground font-bold px-3 py-1 uppercase tracking-widest text-[10px]">
                    {ex.category}
                  </Badge>
                </div>
              </div>
              <Link 
                to={`/exercises/${encodeURIComponent(ex.name)}`}
                className="flex items-center gap-2 text-accent font-bold hover:underline mt-2"
              >
                <Info className="w-4 h-4" /> View Details
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Exercises;