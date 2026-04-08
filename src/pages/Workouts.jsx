import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ChevronRight, History } from "lucide-react";
import { getWorkouts } from "@/lib/store";

const Workouts = () => {
  const workoutHistory = getWorkouts();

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
          <Link key={workout.id} to={`/workouts/${workout.id}`}>
            <Card className="group hover:shadow-2xl transition-all cursor-pointer border-2 border-accent/10 hover:border-accent bg-white dark:bg-slate-900 overflow-hidden">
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
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Workouts;