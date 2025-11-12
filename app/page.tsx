'use client';

import { useState } from 'react';
import UploadForm from '@/components/UploadForm';
import Dashboard from '@/components/Dashboard';
import type { RunEntry } from '@/lib/types';

export default function Home() {
  const [data, setData] = useState<RunEntry[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  return (
    <main className="min-h-screen p-6">
      <div className="mx-auto max-w-5xl space-y-8">
        <h1 className="text-3xl font-bold text-center">CSV Runner Dashboard</h1>

        <UploadForm
          onParse={(d) => {
            setData(d);
            setError(null);
          }}
          onError={setError}
        />

        {error && (
          <div className="rounded-md bg-red-50 p-4 text-red-800 border border-red-200">
            {error}
          </div>
        )}

        {data && <Dashboard data={data} />}
      </div>
    </main>
  );
}