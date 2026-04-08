import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dumbbell, Save, X } from "lucide-react";
import { saveWorkout } from "@/lib/store";
import { showSuccess } from "@/utils/toast";

const NewWorkout = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    duration: "",
    exercises: "",
    volume: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newWorkout = {
      ...formData,
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      volume: `${formData.volume}kg`,
      duration: `${formData.duration}m`,
      exercises: parseInt(formData.exercises)
    };
    saveWorkout(newWorkout);
    showSuccess("Workout saved successfully!");
    navigate("/workouts");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-700">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-black text-primary">Log New Session</h1>
        <p className="text-muted-foreground italic">Record your progress and stay consistent.</p>
      </div>

      <Card className="border-2 border-accent/20 shadow-2xl">
        <CardHeader className="bg-primary/5 border-b border-accent/10">
          <CardTitle className="text-xl font-bold text-primary flex items-center justify-center gap-2">
            <Dumbbell className="w-5 h-5" /> Session Details
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Workout Title</Label>
              <Input 
                id="title" 
                placeholder="e.g. Upper Body Power" 
                required 
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="border-2 focus:border-accent"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="duration">Duration (mins)</Label>
                <Input 
                  id="duration" 
                  type="number" 
                  placeholder="60" 
                  required 
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  className="border-2 focus:border-accent"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="exercises">Exercises Count</Label>
                <Input 
                  id="exercises" 
                  type="number" 
                  placeholder="6" 
                  required 
                  value={formData.exercises}
                  onChange={(e) => setFormData({...formData, exercises: e.target.value})}
                  className="border-2 focus:border-accent"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="volume">Total Volume (kg)</Label>
                <Input 
                  id="volume" 
                  type="number" 
                  placeholder="5000" 
                  required 
                  value={formData.volume}
                  onChange={(e) => setFormData({...formData, volume: e.target.value})}
                  className="border-2 focus:border-accent"
                />
              </div>
            </div>
            <div className="flex gap-4 pt-4">
              <Button 
                type="button" 
                variant="outline" 
                className="flex-1 rounded-full flex items-center justify-center gap-2 h-12" 
                onClick={() => navigate(-1)}
              >
                <X className="w-4 h-4" /> 
                <span className="leading-none">Cancel</span>
              </Button>
              <Button 
                type="submit" 
                className="flex-1 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 flex items-center justify-center gap-2 h-12"
              >
                <Save className="w-4 h-4" /> 
                <span className="leading-none">Save Workout</span>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default NewWorkout;