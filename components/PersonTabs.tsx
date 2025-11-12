'use client';

import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import PersonChart from './PersonChart';
import MetricCard from './MetricCard';
import type { RunEntry } from '@/lib/types';

type Props = {
  data: RunEntry[];
};

export default function PersonTabs({ data }: Props) {
  const people = Array.from(new Set(data.map((d) => d.person)));

  const computeMetrics = (entries: RunEntry[]) => {
    const miles = entries.map((e) => e.miles);
    const total = miles.reduce((a, b) => a + b, 0);
    const avg = total / miles.length;
    const min = Math.min(...miles);
    const max = Math.max(...miles);
    return { avg: avg.toFixed(2), min, max };
  };

  return (
    <Tabs defaultValue={people[0]} className="w-full">
      <TabsList className="grid w-full" style={{ gridTemplateColumns: `repeat(${people.length}, 1fr)` }}>
        {people.map((p) => (
          <TabsTrigger key={p} value={p}>
            {p}
          </TabsTrigger>
        ))}
      </TabsList>

      {people.map((person) => {
        const personData = data.filter((d) => d.person === person);
        const { avg, min, max } = computeMetrics(personData);

        return (
          <TabsContent key={person} value={person} className="space-y-6 mt-6">
            <div className="grid grid-cols-3 gap-4">
              <MetricCard title="Average Miles" value={avg} />
              <MetricCard title="Min Miles" value={min} />
              <MetricCard title="Max Miles" value={max} />
            </div>
            <PersonChart data={personData} />
          </TabsContent>
        );
      })}
    </Tabs>
  );
}