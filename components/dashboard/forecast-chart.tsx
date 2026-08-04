'use client';

import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { useTheme } from '@/components/theme-provider';
import { useEffect, useState } from 'react';

interface ForecastChartProps {
  data: any[];
  title?: string;
  height?: number;
}

export function ForecastChart({
  data,
  title = 'Demand Forecast',
  height = 350,
}: ForecastChartProps) {
  const [mounted, setMounted] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div style={{ height }} className="bg-muted rounded-lg" />;

  const gridColor = isDark ? '#1f2937' : '#e5e7eb';
  const textColor = isDark ? '#f0f4f8' : '#0f1419';
  const tooltipBg = isDark ? '#1a2332' : '#ffffff';
  const tooltipBorder = isDark ? '#374151' : '#e5e7eb';

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div
          className="rounded-lg border border-border bg-card p-3 shadow-lg"
          style={{
            backgroundColor: tooltipBg,
            borderColor: tooltipBorder,
          }}
        >
          <p className="text-sm font-medium text-foreground">
            {payload[0].payload.name}
          </p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full rounded-lg border border-border bg-card p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Historical and projected demand trends
        </p>
      </div>

      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorHistorical" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorForecasted" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis
            dataKey="name"
            stroke={textColor}
            style={{ fontSize: '12px' }}
          />
          <YAxis stroke={textColor} style={{ fontSize: '12px' }} />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: '12px', color: textColor }}
            iconType="line"
          />
          <Area
            type="monotone"
            dataKey="historical"
            stroke="#3b82f6"
            fillOpacity={1}
            fill="url(#colorHistorical)"
            name="Historical Demand"
            isAnimationActive={true}
            animationDuration={800}
          />
          <Area
            type="monotone"
            dataKey="forecasted"
            stroke="#06b6d4"
            fillOpacity={1}
            fill="url(#colorForecasted)"
            name="Forecasted Demand"
            isAnimationActive={true}
            animationDuration={800}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
