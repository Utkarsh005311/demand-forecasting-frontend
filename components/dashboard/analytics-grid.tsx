'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useTheme } from '@/components/theme-provider';
import { useEffect, useState } from 'react';

interface AnalyticsGridProps {
  demandByStore: any[];
  topProducts: any[];
  demandDistribution: any[];
}

export function AnalyticsGrid({
  demandByStore,
  topProducts,
  demandDistribution,
}: AnalyticsGridProps) {
  const [mounted, setMounted] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="grid grid-cols-1 md:grid-cols-2 gap-6" />;

  const gridColor = isDark ? '#1f2937' : '#e5e7eb';
  const textColor = isDark ? '#f0f4f8' : '#0f1419';

  const ChartTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border border-border bg-card p-2 shadow-lg">
          <p className="text-xs font-medium text-foreground">
            {payload[0].payload.name}
          </p>
          <p className="text-xs" style={{ color: payload[0].color }}>
            {payload[0].name}: {payload[0].value}
          </p>
        </div>
      );
    }
    return null;
  };

  const COLORS = ['#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Demand by Store */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Demand by Store
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={demandByStore}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="name" stroke={textColor} style={{ fontSize: '12px' }} />
            <YAxis stroke={textColor} style={{ fontSize: '12px' }} />
            <Tooltip content={<ChartTooltip />} />
            <Bar
              dataKey="value"
              fill="#3b82f6"
              isAnimationActive={true}
              animationDuration={800}
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Top Products */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Top Products by Demand
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart
            data={topProducts}
            layout="vertical"
            margin={{ left: 80, right: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis type="number" stroke={textColor} style={{ fontSize: '12px' }} />
            <YAxis
              dataKey="name"
              type="category"
              stroke={textColor}
              style={{ fontSize: '11px' }}
              width={75}
            />
            <Tooltip content={<ChartTooltip />} />
            <Bar
              dataKey="value"
              fill="#06b6d4"
              isAnimationActive={true}
              animationDuration={800}
              radius={[0, 8, 8, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Demand Distribution */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Demand Distribution
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={demandDistribution}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              isAnimationActive={true}
              animationDuration={800}
            >
              {demandDistribution.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Insights Card */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Quick Insights
        </h3>
        <div className="space-y-3">
          <div className="flex gap-3 p-3 rounded-lg bg-status/10">
            <div className="w-2 h-2 rounded-full bg-status mt-1.5 flex-shrink-0"></div>
            <p className="text-sm text-foreground">
              Demand is expected to increase 18% compared to last period
            </p>
          </div>
          <div className="flex gap-3 p-3 rounded-lg bg-status-warning/10">
            <div className="w-2 h-2 rounded-full bg-status-warning mt-1.5 flex-shrink-0"></div>
            <p className="text-sm text-foreground">
              Store 3 showing strong demand growth
            </p>
          </div>
          <div className="flex gap-3 p-3 rounded-lg bg-accent/10">
            <div className="w-2 h-2 rounded-full bg-accent mt-1.5 flex-shrink-0"></div>
            <p className="text-sm text-foreground">
              Consider increasing inventory by 25% for peak season
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
