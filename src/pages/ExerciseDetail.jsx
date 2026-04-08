import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Dumbbell, Target, ListChecks, Lightbulb } from "lucide-react";

const exerciseData = {
  "Bench Press": {
    muscle: "Chest",
    category: "Strength",
    instructions: [
      "Lie flat on your back on a bench.",
      "Grip the bar with hands slightly wider than shoulder-width apart.",
      "Lower the bar to your mid-chest slowly.",
      "Push the bar back up until your arms are straight."
    ],
    tips: "Keep your feet flat on the floor and maintain a slight arch in your lower back."
  },
  "Squat": {
    muscle: "Legs",
    category: "Strength",
    instructions: [
      "Stand with feet shoulder-width apart.",
      "Lower your hips back and down as if sitting in a chair.",
      "Keep your chest up and back straight.",
      "Drive through your heels to return to a standing position."
    ],
    tips: "Ensure your knees stay in line with your toes and don't cave inward."
  },
  "Deadlift": {
    muscle: "Back",
    category: "Strength",
    instructions: [
      "Stand with feet hip-width apart, bar over mid-foot.",
      "Bend at the hips and knees to grip the bar.",
      "Keep your back flat and chest up.",
      "Lift the bar by extending your hips and knees simultaneously."
    ],
    tips: "Keep the bar close to your shins throughout the entire movement."
  },
  "Pull Up": {
    muscle: "Back",
    category: "Bodyweight",
    instructions: [
      "Grip the pull-up bar with palms facing away.",
      "Hang with arms fully extended.",
      "Pull yourself up until your chin is over the bar.",
      "Lower yourself back down with control."
    ],
    tips: "Engage your core and avoid swinging your legs for momentum."
  },
  "Overhead Press": {
    muscle: "Shoulders",
    category: "Strength",
    instructions: [
      "Stand with feet shoulder-width apart.",
      "Hold the bar at shoulder height with an overhand grip.",
      "Press the bar directly overhead until arms are locked.",
      "Lower the bar back to your shoulders with control."
    ],
    tips: "Squeeze your glutes and core to stabilize your spine during the lift."
  },
  "Bicep Curl": {
    muscle: "Arms",
    category: "Strength",
    instructions: [
      "Stand tall with a dumbbell in each hand.",
      "Keep your elbows close to your torso.",
      "Curl the weights while contracting your biceps.",
      "Lower the weights back to the starting position."
    ],
    tips: "Avoid using momentum or swinging your body to lift the weight."
  },
  "Tricep Extension": {
    muscle: "Arms",
    category: "Strength",
    instructions: [
      "Hold a dumbbell with both hands overhead.",
      "Lower the weight behind your head by bending your elbows.",
      "Extend your arms to lift the weight back up.",
      "Keep your upper arms stationary throughout."
    ],
    tips: "Keep your elbows tucked in close to your head."
  },
  "Plank": {
    muscle: "Core",
    category: "Bodyweight",
    instructions: [
      "Start in a push-up position but rest on your forearms.",
      "Keep your body in a straight line from head to heels.",
      "Engage your core and glutes.",
      "Hold the position for the desired duration."
    ],
    tips: "Don't let your hips sag or your butt rise too high."
  }
};

const ExerciseDetail = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const exercise = exerciseData[decodeURIComponent(name)];

  if (!exercise) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-primary">Exercise not found</h2>
        <Button variant="link" onClick={() => navigate("/exercises")}>Back to Library</Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-700">
      <Button variant="ghost" onClick={() => navigate(-1)} className="text-primary font-bold">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Library
      </Button>

      <div className="text-center space-y-4">
        <div className="p-4 rounded-full bg-accent/10 text-accent w-fit mx-auto">
          <Dumbbell className="w-10 h-10" />
        </div>
        <h1 className="text-4xl font-black text-primary">{decodeURIComponent(name)}</h1>
        <div className="flex justify-center gap-3">
          <Badge variant="outline" className="border-accent text-accent font-bold px-4 py-1 uppercase tracking-widest">
            {exercise.muscle}
          </Badge>
          <Badge className="bg-primary text-primary-foreground font-bold px-4 py-1 uppercase tracking-widest">
            {exercise.category}
          </Badge>
        </div>
      </div>

      <div className="grid gap-8">
        <Card className="border-2 border-accent/10 shadow-xl">
          <CardHeader className="bg-primary/5 border-b border-accent/10">
            <CardTitle className="text-xl font-black text-primary flex items-center gap-2">
              <ListChecks className="w-5 h-5 text-accent" /> Instructions
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <ul className="space-y-4">
              {exercise.instructions.map((step, index) => (
                <li key={index} className="flex gap-4 items-start">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-black">
                    {index + 1}
                  </span>
                  <p className="text-lg text-muted-foreground pt-1">{step}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <div className="grid gap-8 md:grid-cols-2">
          <Card className="border-2 border-accent/10 shadow-lg">
            <CardHeader className="bg-primary/5 border-b border-accent/10">
              <CardTitle className="text-lg font-black text-primary flex items-center gap-2">
                <Target className="w-5 h-5 text-accent" /> Target Muscle
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 text-center">
              <p className="text-2xl font-black text-primary uppercase tracking-tight">{exercise.muscle}</p>
              <p className="text-sm text-muted-foreground italic mt-1">Primary focus area</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-accent/10 shadow-lg">
            <CardHeader className="bg-primary/5 border-b border-accent/10">
              <CardTitle className="text-lg font-black text-primary flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-accent" /> Pro Tip
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-muted-foreground italic">"{exercise.tips}"</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ExerciseDetail;