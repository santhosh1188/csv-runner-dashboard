import OverallChart from './OverallChart';
import PersonTabs from './PersonTabs';
import MetricCard from './MetricCard';
import type { RunEntry } from '@/lib/types';

type Props = { data: RunEntry[] };

export default function Dashboard({ data }: Props) {
  const miles = data.map((d) => d.miles);
  const total = miles.reduce((a, b) => a + b, 0);
  const avg = (total / miles.length).toFixed(2);
  const min = Math.min(...miles);
  const max = Math.max(...miles);

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-bold mb-4">Overall Summary</h2>
        <div className="grid grid-cols-3 gap-4">
          <MetricCard title="Average Miles" value={avg} />
          <MetricCard title="Min Miles" value={min} />
          <MetricCard title="Max Miles" value={max} />
        </div>
      </section>

      <OverallChart data={data} />

      <section>
        <h2 className="text-2xl font-bold mb-4">Per-Person Breakdown</h2>
        <PersonTabs data={data} />
      </section>
    </div>
  );
}