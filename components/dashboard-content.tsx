'use client';
import { predictDemand, forecastCSV } from "@/lib/api";
import { useState } from 'react';
import { Navigation } from '@/components/navigation';
import { KPICard } from '@/components/dashboard/kpi-card';
import { ForecastChart } from '@/components/dashboard/forecast-chart';
import { AnalyticsGrid } from '@/components/dashboard/analytics-grid';
import { ResultsTable } from '@/components/dashboard/results-table';
import { InventoryRecommendations } from '@/components/dashboard/inventory-recommendations';
import { AIInsights } from '@/components/dashboard/ai-insights';
import { CSVUpload } from '@/components/forecast/csv-upload';
import { ScenarioAnalyzer, ScenarioData } from '@/components/forecast/scenario-analyzer';
import { Button } from '@/components/ui/button';
import {
  BarChart3,
  TrendingUp,
  Package,
  Store,
  Download,
  ArrowRight,
} from 'lucide-react';

// Mock data
const generateForecastData = () => {
  const data = [];
  const baseDate = new Date('2024-01-01');
  for (let i = 0; i < 60; i++) {
    const date = new Date(baseDate);
    date.setDate(date.getDate() + i);
    data.push({
      name: date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      historical: Math.floor(Math.random() * 200) + 300,
      forecasted: i < 30 ? null : Math.floor(Math.random() * 200) + 350,
    });
  }
  return data;
};

const demandByStore = [
  { name: 'Store 1', value: 1200 },
  { name: 'Store 2', value: 900 },
  { name: 'Store 3', value: 1500 },
  { name: 'Store 4', value: 800 },
  { name: 'Store 5', value: 1100 },
];

const topProducts = [
  { name: 'Product A', value: 650 },
  { name: 'Product B', value: 580 },
  { name: 'Product C', value: 520 },
  { name: 'Product D', value: 480 },
  { name: 'Product E', value: 420 },
];

const demandDistribution = [
  { name: 'Low', value: 15 },
  { name: 'Medium', value: 55 },
  { name: 'High', value: 30 },
];

interface DashboardState {
  mode: 'upload' | 'manual';
  forecastResults: any | null;
  scenarioResults: any | null;
  csvData: any | null;
  csvFile: File | null;       // ADD THIS
  isProcessing: boolean;
}

export function DashboardContent() {
  const [state, setState] = useState<DashboardState>({
    mode: 'upload',
    forecastResults: null,
    scenarioResults: null,
    csvData: null,
    csvFile: null,
    isProcessing: false,
  });
  const handleCSVSelect = (file: File, preview: any[]) => {
    setState(prev => ({
      ...prev,
      csvData: preview,
      csvFile: file,
    }));
  };
  const handleScenarioAnalyze = async (data: ScenarioData) => {
    setState(prev => ({
      ...prev,
      isProcessing: true,
    }));

    try {
      const result = await predictDemand({
        store: data.storeId,
        item: data.itemId,
        forecast_date: data.forecastDate,
        sales_lag_91: data.salesLag91,
        sales_lag_364: data.salesLag364,
      });

      setState(prev => ({
        ...prev,
        isProcessing: false,

        scenarioResults: {
          storeId: data.storeId,
          itemId: data.itemId,

          predictedDemand: result.predicted_demand,

          demandLevel: result.demand_level.toUpperCase(),

          suggestedInventory: result.suggested_inventory,

          historicalChange: result.historical_change,

          trend: result.trend,

          insights: result.insights,

          salesLag91: data.salesLag91,
          salesLag364: data.salesLag364,
        },
      }));

    } catch (error) {
      console.error("Prediction error:", error);

      setState(prev => ({
        ...prev,
        isProcessing: false,
      }));

      alert(
        error instanceof Error
          ? error.message
          : "Failed to generate prediction."
      );
    }
  };

  const handleGenerateFromCSV = async () => {
    if (!state.csvFile) {
      alert("Please upload a CSV file first.");
      return;
    }

    setState(prev => ({
      ...prev,
      isProcessing: true,
    }));

    try {
      const result = await forecastCSV(state.csvFile);

      setState(prev => ({
        ...prev,
        isProcessing: false,
        forecastResults: {
          totalDemand: result.summary.total_forecasted_demand,
          averageDailyDemand: result.summary.average_demand,
          highestDemandProduct: result.summary.highest_demand_item,
          highestDemandStore: result.summary.highest_demand_store,
          recordsForecasted: result.summary.records_forecasted,
          predictions: result.predictions,
        },
      }));

    } catch (error) {
      console.error("CSV forecast error:", error);

      setState(prev => ({
        ...prev,
        isProcessing: false,
      }));

      alert(
        error instanceof Error
          ? error.message
          : "Failed to generate CSV forecast."
      );
    }
  };
  const hasResults =
    state.forecastResults || state.scenarioResults;
  const realDemandByStore = state.forecastResults?.predictions
    ? Object.values(
      state.forecastResults.predictions.reduce(
        (acc: any, row: any) => {
          const storeName = `Store ${row.store}`;

          if (!acc[storeName]) {
            acc[storeName] = {
              name: storeName,
              value: 0,
            };
          }

          acc[storeName].value += row.predicted_demand;

          return acc;
        },
        {}
      )
    ).map((store: any) => ({
      ...store,
      value: Math.round(store.value),
    }))
    : [];
  const realTopProducts = state.forecastResults?.predictions
    ? Object.values(
      state.forecastResults.predictions.reduce(
        (acc: any, row: any) => {
          const itemName = `Item ${row.item}`;

          if (!acc[itemName]) {
            acc[itemName] = {
              name: itemName,
              value: 0,
            };
          }

          acc[itemName].value += row.predicted_demand;

          return acc;
        },
        {}
      )
    )
      .map((item: any) => ({
        ...item,
        value: Math.round(item.value),
      }))
      .sort((a: any, b: any) => b.value - a.value)
      .slice(0, 5)
    : [];
  const realDemandDistribution = state.forecastResults?.predictions
    ? ["Low", "Medium", "High"].map(level => ({
      name: level,
      value: state.forecastResults.predictions.filter(
        (row: any) => row.demand_level === level
      ).length,
    }))
    : [];
  const realForecastData = state.forecastResults?.predictions
    ? Object.values(
      state.forecastResults.predictions.reduce(
        (acc: any, row: any) => {
          const date = row.date;

          if (!acc[date]) {
            acc[date] = {
              name: date,
              total: 0,
              count: 0,
            };
          }

          acc[date].total += row.predicted_demand;
          acc[date].count += 1;

          return acc;
        },
        {}
      )
    )
      .map((day: any) => ({
        name: day.name,
        historical: null,
        forecasted: Math.round(
          (day.total / day.count) * 100
        ) / 100,
      }))
      .sort(
        (a: any, b: any) =>
          new Date(a.name).getTime() -
          new Date(b.name).getTime()
      )
    : [];
  const realInsights = (() => {
    const predictions = state.forecastResults?.predictions;

    if (!predictions || predictions.length === 0) {
      return [];
    }

    // Total demand by item
    const itemTotals: Record<string, number> = {};

    // Total demand by store
    const storeTotals: Record<string, number> = {};

    let highDemandCount = 0;
    let totalSuggestedStock = 0;
    let totalPredictedDemand = 0;

    predictions.forEach((row: any) => {
      itemTotals[row.item] =
        (itemTotals[row.item] || 0) + row.predicted_demand;

      storeTotals[row.store] =
        (storeTotals[row.store] || 0) + row.predicted_demand;

      if (row.demand_level === "High") {
        highDemandCount++;
      }

      totalPredictedDemand += row.predicted_demand;
      totalSuggestedStock += row.suggested_stock;
    });

    // Highest-demand item
    const topItem = Object.entries(itemTotals).sort(
      (a, b) => b[1] - a[1]
    )[0];

    // Highest-demand store
    const topStore = Object.entries(storeTotals).sort(
      (a, b) => b[1] - a[1]
    )[0];

    const highDemandPercentage =
      (highDemandCount / predictions.length) * 100;

    const stockBuffer =
      totalSuggestedStock - totalPredictedDemand;

    return [
      {
        text: `Item ${topItem[0]} has the highest forecasted demand at approximately ${Math.round(
          topItem[1]
        ).toLocaleString()} units.`,
        type: "positive" as const,
      },

      {
        text: `Store ${topStore[0]} has the highest overall forecasted demand and should receive priority during inventory allocation.`,
        type: "warning" as const,
      },

      {
        text: `${highDemandPercentage.toFixed(
          1
        )}% of forecasts are classified as high demand.`,
        type:
          highDemandPercentage > 30
            ? ("warning" as const)
            : ("neutral" as const),
      },

      {
        text: `The recommended inventory plan provides approximately ${Math.round(
          stockBuffer
        ).toLocaleString()} additional units above predicted demand as a safety buffer.`,
        type: "neutral" as const,
      },
    ];
  })();
  const realInventoryRecommendations = (() => {
    const predictions = state.forecastResults?.predictions;

    if (!predictions || predictions.length === 0) {
      return [];
    }

    // Get unique SKUs (store + item combinations) for each demand level
    const lowSKUs = new Set<string>();
    const mediumSKUs = new Set<string>();
    const highSKUs = new Set<string>();

    let lowStock = 0;
    let mediumStock = 0;
    let highStock = 0;

    predictions.forEach((row: any) => {
      const sku = `${row.store}-${row.item}`;

      if (row.demand_level === "Low") {
        lowSKUs.add(sku);
        lowStock += row.suggested_stock;
      }

      if (row.demand_level === "Medium") {
        mediumSKUs.add(sku);
        mediumStock += row.suggested_stock;
      }

      if (row.demand_level === "High") {
        highSKUs.add(sku);
        highStock += row.suggested_stock;
      }
    });

    return [
      {
        title: "LOW DEMAND",
        description: "Reduce excess inventory",

        items: [
          `${lowSKUs.size} store-item combinations show low demand`,
          `Recommended stock across low-demand forecasts: ${Math.round(
            lowStock
          ).toLocaleString()} units`,
          "Consider reducing replenishment for consistently low-demand items",
        ],

        count: lowSKUs.size,
      },

      {
        title: "STABLE DEMAND",
        description: "Maintain current stock levels",

        items: [
          `${mediumSKUs.size} store-item combinations show medium demand`,
          `Recommended stock across medium-demand forecasts: ${Math.round(
            mediumStock
          ).toLocaleString()} units`,
          "Maintain planned inventory while monitoring demand changes",
        ],

        count: mediumSKUs.size,
      },

      {
        title: "HIGH DEMAND",
        description: "Prioritize replenishment",

        items: [
          `${highSKUs.size} store-item combinations show high demand`,
          `Recommended stock across high-demand forecasts: ${Math.round(
            highStock
          ).toLocaleString()} units`,
          "Prioritize high-demand items when allocating inventory",
        ],

        count: highSKUs.size,
      },
    ];
  })();
  const handleDownloadCSV = () => {
    const predictions = state.forecastResults?.predictions;

    if (!predictions || predictions.length === 0) {
      alert("No forecast data available to download.");
      return;
    }

    const headers = [
      "date",
      "store",
      "item",
      "predicted_demand",
      "demand_level",
      "suggested_stock",
    ];

    const rows = predictions.map((row: any) => [
      row.date,
      row.store,
      row.item,
      row.predicted_demand,
      row.demand_level,
      row.suggested_stock,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row: any[]) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "demand_forecast_predictions.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container px-4 md:px-6 py-8 md:py-12">
        {/* Hero Section */}
        {!hasResults && (
          <section className="mb-12 md:mb-16">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
                Predict Demand. Optimize Inventory.
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Transform historical sales data into intelligent demand forecasts and
                actionable supply chain insights.
              </p>
            </div>
          </section>
        )}

        {/* Mode Selector */}
        {!hasResults && (
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 p-1 rounded-lg bg-muted border border-border">
              <button
                onClick={() =>
                  setState(prev => ({
                    ...prev,
                    mode: 'upload',
                    forecastResults: null,
                    scenarioResults: null,
                    csvData: null,
                    csvFile: null,
                    isProcessing: false,
                  }))
                }
                className={`px-4 py-2 rounded-md font-medium transition-all ${state.mode === 'upload'
                  ? 'bg-accent text-accent-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
                  }`}
              >
                Upload CSV
              </button>
              <button
                onClick={() =>
                  setState(prev => ({
                    ...prev,
                    mode: 'manual',
                    forecastResults: null,
                    scenarioResults: null,
                    csvData: null,
                    csvFile: null,
                    isProcessing: false,
                  }))
                }
                className={`px-4 py-2 rounded-md font-medium transition-all ${state.mode === 'manual'
                  ? 'bg-accent text-accent-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
                  }`}
              >
                Manual Forecast
              </button>
            </div>
          </div>
        )}

        {/* Upload Mode */}
        {!hasResults && state.mode === 'upload' && (
          <div className="max-w-2xl mb-12">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Upload Historical Sales Data
              </h2>
              <p className="text-muted-foreground">
                Upload your sales dataset and let DemandAI generate demand forecasts
                across stores and products.
              </p>
            </div>
            <div className="space-y-4">
              <CSVUpload
                onFileSelect={handleCSVSelect}
                loading={state.isProcessing}
              />
              {state.csvData && (
                <Button
                  onClick={handleGenerateFromCSV}
                  disabled={state.isProcessing}
                  className="w-full h-11 bg-accent hover:bg-accent/90 text-accent-foreground font-medium"
                >
                  {state.isProcessing ? 'Processing...' : 'Generate Demand Forecast'}
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Manual Mode */}
        {!hasResults && state.mode === 'manual' && (
          <div className="max-w-2xl mb-12">
            <ScenarioAnalyzer
              onAnalyze={handleScenarioAnalyze}
              loading={state.isProcessing}
            />
          </div>
        )}

        {/* Results Dashboard */}
        {hasResults && (
          <div className="space-y-8">
            {/* KPI Cards */}
            {state.forecastResults && (
              <>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    Forecast Results
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <KPICard
                      title="Total Forecasted Demand"
                      value={state.forecastResults.totalDemand}
                      unit="units"
                      icon={TrendingUp}
                      trend={18}
                    />
                    <KPICard
                      title="Average Daily Demand"
                      value={state.forecastResults.averageDailyDemand}
                      unit="units/day"
                      icon={BarChart3}
                      trend={12}
                    />
                    <KPICard
                      title="Highest Demand Product"
                      value={state.forecastResults.highestDemandProduct}
                      description={`Item ${state.forecastResults.highestDemandProduct}`}
                      icon={Package}
                    />
                    <KPICard
                      title="Highest Demand Store"
                      value={state.forecastResults.highestDemandStore}
                      description={`Store ${state.forecastResults.highestDemandStore}`}
                      icon={Store}
                    />
                  </div>
                </div>

                {/* Charts */}
                <ForecastChart
                  data={realForecastData}
                  title="Average Predicted Demand by Date"
                />
                <AnalyticsGrid
                  demandByStore={realDemandByStore}
                  topProducts={realTopProducts}
                  demandDistribution={realDemandDistribution}
                />

                {/* AI Insights */}
                <AIInsights insights={realInsights} />

                {/* Inventory Recommendations */}
                <InventoryRecommendations
                  recommendations={realInventoryRecommendations}
                />

                {/* Results Table */}
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    Forecast Details
                  </h2>
                  <ResultsTable
                    data={state.forecastResults.predictions.map((row: any) => ({
                      date: row.date,
                      store: `Store ${row.store}`,
                      item: `Item ${row.item}`,
                      predictedDemand: row.predicted_demand,
                      demandLevel: row.demand_level,
                      suggestedStock: row.suggested_stock,
                      trend: "Forecasted",
                    }))}
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    onClick={() => setState(prev => ({
                      ...prev,
                      forecastResults: null,
                      scenarioResults: null,
                      csvData: null,
                      csvFile: null,
                    }))}
                    variant="outline"
                    className="h-11 px-6"
                  >
                    New Forecast
                  </Button>
                  <Button
                    onClick={handleDownloadCSV}
                    className="h-11 px-6 bg-accent hover:bg-accent/90 text-accent-foreground font-medium gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download Forecast CSV
                  </Button>
                </div>
              </>
            )}

            {/* Scenario Results */}
            {state.scenarioResults && (
              <>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    Scenario Analysis Result
                  </h2>

                  {/* Main Result Card */}
                  <div className="bg-card border border-border rounded-lg p-8 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-2">
                          PREDICTED DEMAND
                        </p>
                        <div className="flex items-baseline gap-2 mb-6">
                          <span className="text-5xl font-bold text-foreground">
                            {state.scenarioResults.predictedDemand}
                          </span>
                          <span className="text-lg text-muted-foreground">units</span>
                        </div>

                        <div className="space-y-4">
                          <div className="p-3 rounded-lg bg-muted">
                            <p className="text-xs text-muted-foreground">Demand Level</p>
                            <p className="text-lg font-semibold text-foreground">
                              {state.scenarioResults.demandLevel}
                            </p>
                          </div>
                          <div className="p-3 rounded-lg bg-muted">
                            <p className="text-xs text-muted-foreground">
                              Suggested Inventory
                            </p>
                            <p className="text-lg font-semibold text-foreground">
                              {state.scenarioResults.suggestedInventory} units
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="p-4 rounded-lg border border-border bg-card hover:border-accent/50 transition-colors">
                          <p className="text-xs text-muted-foreground mb-1">
                            Historical Change
                          </p>
                          <p className="text-2xl font-bold text-status">
                            +{state.scenarioResults.historicalChange}%
                          </p>
                        </div>
                        <div className="p-4 rounded-lg border border-border bg-card hover:border-accent/50 transition-colors">
                          <p className="text-xs text-muted-foreground mb-1">Trend</p>
                          <p className="text-2xl font-bold text-accent">
                            {state.scenarioResults.trend}
                          </p>
                        </div>
                        <div className="p-4 rounded-lg bg-accent/10 border border-accent/30">
                          <p className="text-sm font-medium text-foreground">
                            {`Store ${state.scenarioResults.storeId} - Product ${state.scenarioResults.itemId}`}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Configuration analyzed
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Comparison Chart */}
                  <ForecastChart
                    data={[
                      {
                        name: 'Sales 364d Ago',
                        historical: state.scenarioResults.predictedDemand * 0.85,
                        forecasted: state.scenarioResults.predictedDemand * 0.9,
                      },
                      {
                        name: 'Sales 91d Ago',
                        historical: state.scenarioResults.predictedDemand * 0.95,
                        forecasted: state.scenarioResults.predictedDemand * 0.98,
                      },
                      {
                        name: 'Predicted',
                        historical: state.scenarioResults.predictedDemand * 0.98,
                        forecasted: state.scenarioResults.predictedDemand,
                      },
                    ]}
                    title="Demand Comparison"
                    height={300}
                  />

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 mt-6">
                    <Button
                      onClick={() => setState(prev => ({
                        ...prev,
                        forecastResults: null,
                        scenarioResults: null,
                      }))}
                      variant="outline"
                      className="h-11 px-6"
                    >
                      Try Another Scenario
                    </Button>
                    <Button className="h-11 px-6 bg-accent hover:bg-accent/90 text-accent-foreground font-medium">
                      Apply to Inventory <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
