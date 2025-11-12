'use client';

import { useState } from 'react';
import { parseCSV } from '@/lib/parseCSV';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Upload } from 'lucide-react';

type Props = {
  onParse: (data: any[]) => void;
  onError: (msg: string) => void;
};

export default function UploadForm({ onParse, onError }: Props) {
  const [loading, setLoading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const result = await parseCSV(file);
    setLoading(false);

    if (!result.success) {
      onError(result.error);
      return;
    }

    onParse(result.data);
  };

  return (
    <Card className="p-6">
      <label htmlFor="csv-upload" className="block">
        <input
          id="csv-upload"
          type="file"
          accept=".csv"
          onChange={handleFile}
          disabled={loading}
          className="hidden"
        />
        <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg cursor-pointer hover:border-gray-400 transition-colors">
          <Upload className="w-10 h-10 mb-3 text-gray-500" />
          <p className="text-sm text-gray-600">
            {loading ? 'Parsing...' : 'Click to upload CSV'}
          </p>
        </div>
      </label>
    </Card>
  );
}