import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Dumbbell, ArrowLeft, TrendingUp } from "lucide-react";
import { getWorkoutById } from "@/lib/store";

const WorkoutDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const workout = getWorkoutById(id);

  if (!workout) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-primary">Workout not found</h2>
        <Button variant="link" onClick={() => navigate("/workouts")}>Back to History</Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-700">
      <Button variant="ghost" onClick={() => navigate(-1)} className="text-primary font-bold">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back
      </Button>

      <div className="text-center space-y-4">
        <div className="p-4 rounded-full bg-primary/10 text-primary w-fit mx-auto">
          <Dumbbell className="w-10 h-10" />
        </div>
        <h1 className="text-4xl font-black text-primary">{workout.title}</h1>
        <p className="text-muted-foreground font-medium">{workout.date}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-2 border-accent/20 text-center p-6">
          <Clock className="w-6 h-6 text-accent mx-auto mb-2" />
          <p className="text-sm text-muted-foreground uppercase font-bold">Duration</p>
          <p className="text-2xl font-black text-primary">{workout.duration}</p>
        </Card>
        <Card className="border-2 border-accent/20 text-center p-6">
          <Dumbbell className="w-6 h-6 text-accent mx-auto mb-2" />
          <p className="text-sm text-muted-foreground uppercase font-bold">Exercises</p>
          <p className="text-2xl font-black text-primary">{workout.exercises}</p>
        </Card>
        <Card className="border-2 border-accent/20 text-center p-6">
          <TrendingUp className="w-6 h-6 text-accent mx-auto mb-2" />
          <p className="text-sm text-muted-foreground uppercase font-bold">Volume</p>
          <p className="text-2xl font-black text-primary">{workout.volume}</p>
        </Card>
      </div>

      <Card className="border-2 border-accent/20 shadow-xl">
        <CardHeader className="bg-primary/5 border-b border-accent/10">
          <CardTitle className="text-xl font-bold text-primary text-center">Session Summary</CardTitle>
        </CardHeader>
        <CardContent className="p-8 text-center space-y-4">
          <p className="text-lg text-muted-foreground italic">
            "Great session! You maintained high intensity throughout the {workout.duration} workout. 
            Your total volume of {workout.volume} shows consistent progress."
          </p>
          <div className="pt-4">
            <Button className="rounded-full bg-primary text-primary-foreground px-8">
              Share Achievement
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WorkoutDetail;