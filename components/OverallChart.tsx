'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineProps,
} from 'recharts';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import type { RunEntry } from '@/lib/types';

type Props = { data: RunEntry[] };

export default function OverallChart({ data }: Props) {
  const agg = data.reduce((acc, cur) => {
    const key = cur.date.toISOString().split('T')[0];
    acc[key] = (acc[key] || 0) + cur.miles;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(agg)
    .map(([date, miles]) => ({ date, miles }))
    .sort((a, b) => a.date.localeCompare(b.date));

  if (chartData.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <h3 className="text-lg font-semibold">Total Miles per Day</h3>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="miles"
              stroke="#3b82f6"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}