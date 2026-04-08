import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, TrendingUp, Calendar, Award, Zap, Dumbbell } from "lucide-react";
import { Link } from "react-router-dom";
import { getWorkouts } from "@/lib/store";

const Dashboard = () => {
  const workouts = getWorkouts();
  const recentWorkouts = workouts.slice(0, 3);
  
  const stats = [
    { label: "Workouts", value: workouts.length.toString(), icon: Calendar, color: "text-purple-600" },
    { label: "Volume", value: "45.2k kg", icon: TrendingUp, color: "text-amber-600" },
    { label: "Streak", value: "5 days", icon: Zap, color: "text-purple-600" },
    { label: "PRs", value: "3", icon: Award, color: "text-amber-600" },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-700 text-center">
      <div className="flex flex-col items-center space-y-6">
        <div className="p-4 rounded-full bg-accent/10 text-accent shadow-inner">
          <TrendingUp className="w-12 h-12" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-primary">Welcome Back</h1>
          <p className="text-muted-foreground text-lg italic max-w-md mx-auto">
            Track your progress and reach your fitness goals with precision.
          </p>
        </div>
        <div className="w-full max-w-sm px-6">
          <Button 
            asChild 
            className="w-full h-14 rounded-full text-lg font-bold shadow-2xl hover:scale-105 transition-all bg-accent text-accent-foreground hover:bg-accent/90 border-2 border-accent/20"
          >
            <Link to="/workouts/new" className="flex items-center justify-center gap-2">
              <Plus className="h-6 w-6 shrink-0" /> 
              <span>Start New Workout</span>
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="overflow-hidden border-2 border-accent/20 shadow-lg bg-white dark:bg-slate-900 hover:border-accent transition-all hover:-translate-y-1">
            <CardHeader className="flex flex-col items-center justify-center space-y-2 pb-2">
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <div className="text-3xl font-black text-primary">{stat.value}</div>
              <p className="text-xs text-accent font-bold mt-1">+12% this month</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card className="border-2 border-accent/20 shadow-xl overflow-hidden bg-white dark:bg-slate-900">
          <CardHeader className="bg-primary/5 border-b-2 border-accent/10">
            <CardTitle className="text-xl font-black text-primary uppercase tracking-tight">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 p-6">
            {recentWorkouts.map((workout) => (
              <div key={workout.id} className="flex flex-col items-center p-5 rounded-2xl bg-secondary/40 border-2 border-accent/5 hover:border-accent/20 transition-all">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mb-3 shadow-lg">
                  <Dumbbell className="w-6 h-6" />
                </div>
                <div className="text-center">
                  <p className="font-black text-lg text-primary">{workout.title}</p>
                  <p className="text-sm text-muted-foreground font-medium italic">{workout.date} • {workout.duration}</p>
                </div>
                <Button asChild variant="link" className="mt-2 text-accent font-black uppercase text-xs tracking-widest">
                  <Link to={`/workouts/${workout.id}`}>View Summary</Link>
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-2 border-accent/20 shadow-xl overflow-hidden bg-white dark:bg-slate-900">
          <CardHeader className="bg-primary/5 border-b-2 border-accent/10">
            <CardTitle className="text-xl font-black text-primary uppercase tracking-tight">Weekly Progress</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="relative w-44 h-44 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="88"
                  cy="88"
                  r="78"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="transparent"
                  className="text-secondary"
                />
                <circle
                  cx="88"
                  cy="88"
                  r="78"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="transparent"
                  strokeDasharray={490}
                  strokeDashoffset={490 * (1 - 0.75)}
                  className="text-accent transition-all duration-1000 ease-out"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-black text-primary">3/4</span>
                <span className="text-xs uppercase font-black text-muted-foreground tracking-widest mt-1">Workouts</span>
              </div>
            </div>
            <p className="mt-8 text-base text-center text-muted-foreground font-medium italic max-w-[260px]">
              You are one session away from completing your weekly goal.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;