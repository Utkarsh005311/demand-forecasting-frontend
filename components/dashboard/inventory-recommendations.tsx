'use client';

import { TrendingDown, Minus, TrendingUp } from 'lucide-react';

export interface RecommendationCategory {
  title: string;
  description: string;
  icon?: React.ReactNode;
  bgColor?: string;
  items: string[];
  count: number;
}

interface InventoryRecommendationsProps {
  recommendations?: RecommendationCategory[];
}

export function InventoryRecommendations({
  recommendations,
}: InventoryRecommendationsProps) {

  const defaultRecommendations: RecommendationCategory[] = [
    {
      title: 'LOW DEMAND',
      description: 'Reduce excess inventory',
      icon: <TrendingDown className="w-6 h-6" />,
      bgColor:
        'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800',
      items: [
        'Low-demand items may require reduced inventory levels',
        'Consider markdown strategies for excess stock',
        'Review purchase orders before restocking',
      ],
      count: 0,
    },
    {
      title: 'STABLE DEMAND',
      description: 'Maintain current stock levels',
      icon: <Minus className="w-6 h-6" />,
      bgColor:
        'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800',
      items: [
        'Demand is within the normal forecast range',
        'Maintain recommended inventory levels',
        'Continue monitoring demand patterns',
      ],
      count: 0,
    },
    {
      title: 'HIGH DEMAND',
      description: 'Consider increasing safety stock',
      icon: <TrendingUp className="w-6 h-6" />,
      bgColor:
        'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800',
      items: [
        'High-demand items may require additional inventory',
        'Maintain sufficient safety stock',
        'Prioritize replenishment for high-demand products',
      ],
      count: 0,
    },
  ];

  const displayRecommendations =
    recommendations || defaultRecommendations;

  const getIcon = (title: string) => {
    if (title.includes('LOW')) {
      return <TrendingDown className="w-6 h-6" />;
    }

    if (title.includes('HIGH')) {
      return <TrendingUp className="w-6 h-6" />;
    }

    return <Minus className="w-6 h-6" />;
  };

  const getBgColor = (title: string) => {
    if (title.includes('LOW')) {
      return 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800';
    }

    if (title.includes('HIGH')) {
      return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800';
    }

    return 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800';
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Inventory Recommendations
        </h3>

        <p className="text-sm text-muted-foreground">
          AI-powered suggestions based on demand patterns and forecasts
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {displayRecommendations.map((rec, index) => (
          <div
            key={index}
            className={`rounded-lg border p-6 ${rec.bgColor || getBgColor(rec.title)
              } transition-all hover:shadow-md`}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="font-bold text-foreground text-sm">
                  {rec.title}
                </h4>

                <p className="text-xs text-muted-foreground mt-1">
                  {rec.description}
                </p>
              </div>

              <div className="text-foreground opacity-50 flex-shrink-0">
                {rec.icon || getIcon(rec.title)}
              </div>
            </div>

            <ul className="space-y-2 mb-4">
              {rec.items.map((item, i) => (
                <li
                  key={i}
                  className="text-sm text-foreground flex gap-2"
                >
                  <span className="text-accent">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-current border-opacity-10">
              <p className="text-xs font-medium text-muted-foreground">
                {rec.count} SKUs affected
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}