import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ChevronRight, History } from "lucide-react";

const Workouts = () => {
  const workoutHistory = [
    { id: '1', title: 'Leg Day', date: 'Oct 24, 2023', duration: '75m', exercises: 6, volume: '8,400kg' },
    { id: '2', title: 'Pull Day', date: 'Oct 22, 2023', duration: '60m', exercises: 5, volume: '5,200kg' },
    { id: '3', title: 'Push Day', date: 'Oct 20, 2023', duration: '65m', exercises: 7, volume: '6,100kg' },
    { id: '4', title: 'Full Body', date: 'Oct 18, 2023', duration: '90m', exercises: 8, volume: '9,800kg' },
  ];

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-700 text-center">
      <div className="flex flex-col items-center space-y-2">
        <div className="p-3 rounded-full bg-primary/10 text-primary mb-2">
          <History className="w-8 h-8" />
        </div>
        <h1 className="text-4xl font-black text-primary">Workout History</h1>
        <p className="text-muted-foreground italic">A comprehensive log of your training sessions.</p>
      </div>

      <div className="grid gap-6">
        {workoutHistory.map((workout) => (
          <Card key={workout.id} className="group hover:shadow-2xl transition-all cursor-pointer border-2 border-accent/10 hover:border-accent bg-white dark:bg-slate-900 overflow-hidden">
            <CardContent className="p-0">
              <div className="flex flex-col md:flex-row items-center p-6 gap-6">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                  <Calendar className="w-8 h-8" />
                </div>
                <div className="flex-1 space-y-3">
                  <div className="flex flex-col items-center md:items-start gap-2">
                    <h3 className="font-black text-2xl text-primary">{workout.title}</h3>
                    <Badge className="bg-accent text-accent-foreground font-bold px-4 py-1">
                      {workout.volume} Total Volume
                    </Badge>
                  </div>
                  <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm font-medium text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-accent" /> {workout.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-accent" /> {workout.duration}
                    </span>
                    <span className="flex items-center gap-2">
                      <History className="w-4 h-4 text-accent" /> {workout.exercises} Exercises
                    </span>
                  </div>
                </div>
                <div className="hidden md:block">
                  <ChevronRight className="w-8 h-8 text-accent group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Workouts;