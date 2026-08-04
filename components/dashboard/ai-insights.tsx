'use client';

import { Sparkles } from 'lucide-react';

interface InsightItem {
  text: string;
  type: 'positive' | 'warning' | 'neutral';
}

interface AIInsightsProps {
  insights?: InsightItem[];
}

export function AIInsights({
  insights = [
    {
      text: 'Demand is expected to increase 18% compared to the same period last year.',
      type: 'positive',
    },
    {
      text: 'Consider increasing inventory to approximately 70 units to meet projected demand.',
      type: 'warning',
    },
    {
      text: 'This product is currently showing a high-demand pattern with stable growth trajectory.',
      type: 'neutral',
    },
    {
      text: 'Recent demand is stronger than the longer-term historical level.',
      type: 'positive',
    },
  ],
}: AIInsightsProps) {
  const getInsightBgColor = (type: string) => {
    switch (type) {
      case 'positive':
        return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800';
      case 'warning':
        return 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800';
      case 'neutral':
        return 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800';
      default:
        return 'bg-card border-border';
    }
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'positive':
        return '📈';
      case 'warning':
        return '⚡';
      case 'neutral':
        return '💡';
      default:
        return '✓';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-accent" />
        <h3 className="text-lg font-semibold text-foreground">
          Demand Insights
        </h3>
      </div>

      <div className="space-y-3">
        {insights.map((insight, index) => (
          <div
            key={index}
            className={`flex gap-3 p-4 rounded-lg border ${getInsightBgColor(
              insight.type
            )} transition-all hover:shadow-sm`}
          >
            <span className="text-lg flex-shrink-0 mt-0.5">
              {getInsightIcon(insight.type)}
            </span>
            <p className="text-sm text-foreground">{insight.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
