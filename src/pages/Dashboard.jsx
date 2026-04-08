import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, TrendingUp, Calendar, Award, Zap, Dumbbell } from "lucide-react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const stats = [
    { label: "Workouts", value: "12", icon: Calendar, color: "text-purple-600" },
    { label: "Volume", value: "45.2k kg", icon: TrendingUp, color: "text-amber-600" },
    { label: "Streak", value: "5 days", icon: Zap, color: "text-purple-600" },
    { label: "PRs", value: "3", icon: Award, color: "text-amber-600" },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-700 text-center">
      <div className="flex flex-col items-center space-y-4">
        <div className="p-3 rounded-full bg-accent/10 text-accent">
          <TrendingUp className="w-10 h-10" />
        </div>
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tight text-primary">Welcome Back</h1>
          <p className="text-muted-foreground text-lg italic">Track your progress and reach your fitness goals.</p>
        </div>
        <div className="w-full max-w-xs px-4">
          <Button asChild className="w-full rounded-full py-6 text-lg shadow-xl hover:scale-105 transition-transform bg-accent text-accent-foreground hover:bg-accent/90 whitespace-nowrap">
            <Link to="/workouts">
              <Plus className="mr-2 h-5 w-5 shrink-0" /> Start New Workout
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="overflow-hidden border-2 border-accent/20 shadow-lg bg-white dark:bg-slate-900 hover:border-accent transition-colors">
            <CardHeader className="flex flex-col items-center justify-center space-y-2 pb-2">
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <div className="text-3xl font-black text-primary">{stat.value}</div>
              <p className="text-xs text-accent font-medium mt-1">+12% this month</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card className="border-2 border-accent/20 shadow-xl overflow-hidden">
          <CardHeader className="bg-primary/5 border-b border-accent/10">
            <CardTitle className="text-xl font-bold text-primary">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 p-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col items-center p-4 rounded-xl bg-secondary/50 border border-accent/10 hover:bg-secondary transition-colors">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mb-3 shadow-md">
                  <Dumbbell className="w-6 h-6" />
                </div>
                <div className="text-center">
                  <p className="font-bold text-lg">Upper Body Session</p>
                  <p className="text-sm text-muted-foreground italic">Yesterday • 65 mins</p>
                </div>
                <Button variant="link" className="mt-2 text-accent font-bold">View Summary</Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-2 border-accent/20 shadow-xl overflow-hidden">
          <CardHeader className="bg-primary/5 border-b border-accent/10">
            <CardTitle className="text-xl font-bold text-primary">Weekly Progress</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-10">
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="10"
                  fill="transparent"
                  className="text-secondary"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="10"
                  fill="transparent"
                  strokeDasharray={439.8}
                  strokeDashoffset={439.8 * (1 - 0.75)}
                  className="text-accent transition-all duration-1000 ease-out"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black text-primary">3/4</span>
                <span className="text-xs uppercase font-bold text-muted-foreground tracking-tighter">Workouts</span>
              </div>
            </div>
            <p className="mt-6 text-base text-center text-muted-foreground italic max-w-[250px]">
              You are one session away from completing your weekly goal.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;