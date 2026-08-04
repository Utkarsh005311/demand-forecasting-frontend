'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ScenarioAnalyzerProps {
  onAnalyze: (data: ScenarioData) => void;
  loading?: boolean;
}

export interface ScenarioData {
  storeId: number;
  itemId: number;
  forecastDate: string;
  salesLag91: number;
  salesLag364: number;
}

export function ScenarioAnalyzer({ onAnalyze, loading = false }: ScenarioAnalyzerProps) {
  const [data, setData] = useState<ScenarioData>({
    storeId: 5,
    itemId: 25,
    forecastDate: new Date().toISOString().split('T')[0],
    salesLag91: 450,
    salesLag364: 420,
  });

  const handleChange = (key: keyof ScenarioData, value: any) => {
    setData(prev => ({ ...prev, [key]: value }));
  };

  const handleAnalyze = () => {
    onAnalyze(data);
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-semibold text-foreground">
            Demand Scenario Analyzer
          </h3>
        </div>
        <p className="text-sm text-muted-foreground">
          Adjust variables and instantly explore predicted demand outcomes
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Store ID */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Store ID <span className="text-accent">{data.storeId}</span>
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={data.storeId}
            onChange={(e) => handleChange('storeId', parseInt(e.target.value))}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-accent"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>1</span>
            <span>10</span>
          </div>
        </div>

        {/* Item ID */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Item ID <span className="text-accent">{data.itemId}</span>
          </label>
          <input
            type="range"
            min="1"
            max="50"
            value={data.itemId}
            onChange={(e) => handleChange('itemId', parseInt(e.target.value))}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-accent"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>1</span>
            <span>50</span>
          </div>
        </div>

        {/* Forecast Date */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Forecast Date
          </label>
          <input
            type="date"
            value={data.forecastDate}
            onChange={(e) => handleChange('forecastDate', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-border bg-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        {/* Sales 91 Days Ago */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Sales 91 Days Ago
          </label>
          <input
            type="number"
            value={data.salesLag91}
            onChange={(e) => handleChange('salesLag91', parseInt(e.target.value))}
            className="w-full px-3 py-2 rounded-lg border border-border bg-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        {/* Sales 364 Days Ago */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-2">
            Sales 364 Days Ago
          </label>
          <input
            type="number"
            value={data.salesLag364}
            onChange={(e) => handleChange('salesLag364', parseInt(e.target.value))}
            className="w-full px-3 py-2 rounded-lg border border-border bg-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
      </div>

      <Button
        onClick={handleAnalyze}
        disabled={loading}
        className="w-full h-11 bg-accent hover:bg-accent/90 text-accent-foreground font-medium"
      >
        {loading ? 'Generating Forecast...' : 'Generate AI Forecast'}
      </Button>
    </div>
  );
}
