"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

type Segment = {
  name: string;
  value: number;
  color: string;
};

export default function RingChart({
  data,
  innerLabel,
}: {
  data: Segment[];
  innerLabel?: string;
}) {
  const total = data.reduce((a, b) => a + b.value, 0);
  
  return (
    <div className="relative w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={80}
            outerRadius={110}
            stroke="transparent"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="panel p-4 bg-surface-2/80 backdrop-blur-sm">
          <div className="text-center space-y-1">
            <div className="text-heading-lg text-gradient-cyber font-mono">{Math.round(total)}</div>
            <div className="text-caption text-text-muted">{innerLabel || "Total"}</div>
          </div>
        </div>
      </div>
    </div>
  );
}


