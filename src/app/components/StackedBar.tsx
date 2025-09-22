"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Series = {
  name: string;
  color: string;
};

export default function StackedBar({
  data,
  series,
}: {
  data: Array<Record<string, number | string>>;
  series: Series[];
}) {
  return (
    <div className="w-full h-56">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barCategoryGap={16}>
          <XAxis dataKey="label" stroke="#6b7280" tickLine={false} axisLine={false} />
          <YAxis stroke="#6b7280" tickLine={false} axisLine={false} />
          <Tooltip cursor={{ fill: "rgba(255,255,255,.04)" }} contentStyle={{ background: "#0f1016", border: "1px solid #1a1b22", borderRadius: 8 }} />
          {series.map((s) => (
            <Bar key={s.name} dataKey={s.name} stackId="a" fill={s.color} radius={[4,4,0,0]} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}


