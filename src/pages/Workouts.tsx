import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ChevronRight } from "lucide-react";

const Workouts = () => {
  const workoutHistory = [
    { id: '1', title: 'Leg Day', date: 'Oct 24, 2023', duration: '75m', exercises: 6, volume: '8,400kg' },
    { id: '2', title: 'Pull Day', date: 'Oct 22, 2023', duration: '60m', exercises: 5, volume: '5,200kg' },
    { id: '3', title: 'Push Day', date: 'Oct 20, 2023', duration: '65m', exercises: 7, volume: '6,100kg' },
    { id: '4', title: 'Full Body', date: 'Oct 18, 2023', duration: '90m', exercises: 8, volume: '9,800kg' },
  ];

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold">Workout History</h1>
        <p className="text-muted-foreground">Review your past sessions and performance.</p>
      </div>

      <div className="space-y-4">
        {workoutHistory.map((workout) => (
          <Card key={workout.id} className="group hover:shadow-lg transition-all cursor-pointer border-none shadow-sm">
            <CardContent className="p-0">
              <div className="flex items-center p-4">
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-lg">{workout.title}</h3>
                    <Badge variant="secondary" className="font-normal">{workout.volume}</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {workout.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {workout.duration}
                    </span>
                    <span>{workout.exercises} exercises</span>
                  </div>
                </div>
                <ChevronRight className="text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Workouts;