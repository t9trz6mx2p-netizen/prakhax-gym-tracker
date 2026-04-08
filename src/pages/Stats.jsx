import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { BarChart3 } from "lucide-react";

const Stats = () => {
  const data = [
    { name: 'Mon', volume: 4000 },
    { name: 'Tue', volume: 3000 },
    { name: 'Wed', volume: 2000 },
    { name: 'Thu', volume: 2780 },
    { name: 'Fri', volume: 1890 },
    { name: 'Sat', volume: 2390 },
    { name: 'Sun', volume: 3490 },
  ];

  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-700 text-center">
      <div className="flex flex-col items-center space-y-2">
        <div className="p-3 rounded-full bg-primary/10 text-primary mb-2">
          <BarChart3 className="w-8 h-8" />
        </div>
        <h1 className="text-4xl font-black text-primary">Performance Analytics</h1>
        <p className="text-muted-foreground italic">Monitor your progress with detailed data insights.</p>
      </div>

      <Card className="border-2 border-accent/20 shadow-2xl overflow-hidden bg-white dark:bg-slate-900">
        <CardHeader className="bg-primary/5 border-b border-accent/10">
          <CardTitle className="text-2xl font-black text-primary">Weekly Volume (kg)</CardTitle>
        </CardHeader>
        <CardContent className="h-[400px] w-full pt-8 px-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 14, fontWeight: 'bold', fill: 'hsl(var(--primary))'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: 'hsl(var(--muted-foreground))'}} />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '1rem', 
                  border: '2px solid hsl(var(--accent))', 
                  boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                  backgroundColor: 'white',
                  fontWeight: 'bold'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="volume" 
                stroke="hsl(var(--accent))" 
                fillOpacity={1} 
                fill="url(#colorVolume)" 
                strokeWidth={4}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid gap-8 md:grid-cols-2">
        <Card className="border-2 border-accent/10 shadow-xl bg-white dark:bg-slate-900">
          <CardHeader className="bg-primary/5 border-b border-accent/10">
            <CardTitle className="text-xl font-black text-primary">Muscle Group Focus</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 p-8">
            {[
              { muscle: 'Chest', percent: 85 },
              { muscle: 'Back', percent: 70 },
              { muscle: 'Legs', percent: 45 },
              { muscle: 'Shoulders', percent: 60 },
            ].map((item) => (
              <div key={item.muscle} className="space-y-3">
                <div className="flex justify-between text-sm font-black uppercase tracking-widest">
                  <span className="text-primary">{item.muscle}</span>
                  <span className="text-accent">{item.percent}%</span>
                </div>
                <div className="h-3 w-full bg-secondary rounded-full overflow-hidden border border-accent/10">
                  <div 
                    className="h-full bg-accent transition-all duration-1000 shadow-[0_0_10px_rgba(255,215,0,0.5)]" 
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-2 border-accent/10 shadow-xl bg-white dark:bg-slate-900">
          <CardHeader className="bg-primary/5 border-b border-accent/10">
            <CardTitle className="text-xl font-black text-primary">Personal Records</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 p-8">
            {[
              { ex: 'Bench Press', weight: '100kg', date: '2 days ago' },
              { ex: 'Squat', weight: '140kg', date: '1 week ago' },
              { ex: 'Deadlift', weight: '180kg', date: 'Oct 15' },
            ].map((pr) => (
              <div key={pr.ex} className="flex flex-col items-center p-4 rounded-xl bg-secondary/30 border border-accent/10 hover:bg-secondary/50 transition-colors">
                <p className="font-black text-lg text-primary uppercase tracking-tight">{pr.ex}</p>
                <div className="text-3xl font-black text-accent my-1">{pr.weight}</div>
                <p className="text-xs text-muted-foreground italic">{pr.date}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Stats;