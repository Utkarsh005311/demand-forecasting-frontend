'use client';

import { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ForecastRow {
  date: string;
  store: string;
  item: string;
  predictedDemand: number;
  demandLevel: 'Low' | 'Medium' | 'High';
  suggestedStock: number;
  trend: string;
}

interface ResultsTableProps {
  data?: ForecastRow[];
}

export function ResultsTable({
  data = [
    {
      date: '2024-02-01',
      store: 'Store 1',
      item: 'Product A',
      predictedDemand: 245,
      demandLevel: 'Medium',
      suggestedStock: 270,
      trend: 'Increasing',
    },
    {
      date: '2024-02-01',
      store: 'Store 2',
      item: 'Product B',
      predictedDemand: 189,
      demandLevel: 'Low',
      suggestedStock: 208,
      trend: 'Stable',
    },
    {
      date: '2024-02-02',
      store: 'Store 3',
      item: 'Product C',
      predictedDemand: 412,
      demandLevel: 'High',
      suggestedStock: 453,
      trend: 'Increasing',
    },
    {
      date: '2024-02-02',
      store: 'Store 1',
      item: 'Product C',
      predictedDemand: 356,
      demandLevel: 'High',
      suggestedStock: 392,
      trend: 'Stable',
    },
    {
      date: '2024-02-03',
      store: 'Store 4',
      item: 'Product D',
      predictedDemand: 128,
      demandLevel: 'Low',
      suggestedStock: 141,
      trend: 'Decreasing',
    },
  ],
}: ResultsTableProps) {
  const [sortBy, setSortBy] = useState<keyof ForecastRow | null>('predictedDemand');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [searchTerm, setSearchTerm] = useState('');
  const [storeFilter, setStoreFilter] = useState<string>('');
  const [demandLevelFilter, setDemandLevelFilter] = useState<string>('');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 50;

  const filteredAndSorted = useMemo(() => {
    let result = [...data];

    // Apply filters
    if (searchTerm) {
      result = result.filter(
        row =>
          row.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
          row.date.includes(searchTerm)
      );
    }

    if (storeFilter) {
      result = result.filter(row => row.store === storeFilter);
    }

    if (demandLevelFilter) {
      result = result.filter(row => row.demandLevel === demandLevelFilter);
    }

    // Apply sorting
    if (sortBy) {
      result.sort((a, b) => {
        const aVal = a[sortBy];
        const bVal = b[sortBy];

        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
        }

        const aStr = String(aVal).toLowerCase();
        const bStr = String(bVal).toLowerCase();
        return sortOrder === 'asc'
          ? aStr.localeCompare(bStr)
          : bStr.localeCompare(aStr);
      });
    }

    return result;
  }, [data, searchTerm, storeFilter, demandLevelFilter, sortBy, sortOrder]);
  // Pagination calculations
  const totalPages = Math.max(
    1,
    Math.ceil(filteredAndSorted.length / rowsPerPage)
  );

  const startIndex = (currentPage - 1) * rowsPerPage;

  const paginatedData = filteredAndSorted.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  const handleSort = (column: keyof ForecastRow) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const SortIndicator = ({ column }: { column: keyof ForecastRow }) => {
    if (sortBy !== column) return null;
    return sortOrder === 'asc' ? (
      <ChevronUp className="w-4 h-4" />
    ) : (
      <ChevronDown className="w-4 h-4" />
    );
  };

  const stores = ['Store 1', 'Store 2', 'Store 3', 'Store 4', 'Store 5'];
  const demandLevels = ['Low', 'Medium', 'High'];

  const getDemandLevelColor = (level: string) => {
    switch (level) {
      case 'Low':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400';
      case 'Medium':
        return 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400';
      case 'High':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400';
      default:
        return 'bg-gray-100 dark:bg-gray-900/30';
    }
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input
          type="text"
          placeholder="Search by product or date..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-3 py-2 rounded-lg border border-border bg-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
        />

        <select
          value={storeFilter}
          onChange={(e) => setStoreFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-border bg-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="">All Stores</option>
          {stores.map(store => (
            <option key={store} value={store}>
              {store}
            </option>
          ))}
        </select>

        <select
          value={demandLevelFilter}
          onChange={(e) => setDemandLevelFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-border bg-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="">All Demand Levels</option>
          {demandLevels.map(level => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-foreground">
                  <button
                    onClick={() => handleSort('date')}
                    className="flex items-center gap-2 hover:text-accent transition-colors"
                  >
                    Date
                    <SortIndicator column="date" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left font-semibold text-foreground">
                  <button
                    onClick={() => handleSort('store')}
                    className="flex items-center gap-2 hover:text-accent transition-colors"
                  >
                    Store
                    <SortIndicator column="store" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left font-semibold text-foreground">
                  <button
                    onClick={() => handleSort('item')}
                    className="flex items-center gap-2 hover:text-accent transition-colors"
                  >
                    Item
                    <SortIndicator column="item" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left font-semibold text-foreground">
                  <button
                    onClick={() => handleSort('predictedDemand')}
                    className="flex items-center gap-2 hover:text-accent transition-colors"
                  >
                    Predicted Demand
                    <SortIndicator column="predictedDemand" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left font-semibold text-foreground">
                  <button
                    onClick={() => handleSort('demandLevel')}
                    className="flex items-center gap-2 hover:text-accent transition-colors"
                  >
                    Level
                    <SortIndicator column="demandLevel" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left font-semibold text-foreground">
                  <button
                    onClick={() => handleSort('suggestedStock')}
                    className="flex items-center gap-2 hover:text-accent transition-colors"
                  >
                    Suggested Stock
                    <SortIndicator column="suggestedStock" />
                  </button>
                </th>
                <th className="px-4 py-3 text-left font-semibold text-foreground">
                  <button
                    onClick={() => handleSort('trend')}
                    className="flex items-center gap-2 hover:text-accent transition-colors"
                  >
                    Trend
                    <SortIndicator column="trend" />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((row, index) => (
                <tr
                  key={index}
                  className="border-t border-border hover:bg-muted/50 transition-colors"
                >
                  <td className="px-4 py-3 text-foreground">{row.date}</td>
                  <td className="px-4 py-3 text-foreground">{row.store}</td>
                  <td className="px-4 py-3 text-foreground">{row.item}</td>
                  <td className="px-4 py-3 font-semibold text-foreground">
                    {row.predictedDemand}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getDemandLevelColor(
                        row.demandLevel
                      )}`}
                    >
                      {row.demandLevel}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-foreground">{row.suggestedStock}</td>
                  <td className="px-4 py-3 text-foreground">{row.trend}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Download Button */}
      <div className="flex justify-end">
        <Button className="h-10 px-4 bg-accent hover:bg-accent/90 text-accent-foreground font-medium gap-2">
          <Download className="w-4 h-4" />
          Download CSV
        </Button>
      </div>
      {/* Pagination */}
      <div className="flex items-center justify-center gap-4">
        <Button
          variant="outline"
          disabled={currentPage === 1}
          onClick={() =>
            setCurrentPage(prev => Math.max(1, prev - 1))
          }
        >
          Previous
        </Button>

        <span className="text-sm text-muted-foreground">
          Page {currentPage} of {totalPages}
        </span>

        <Button
          variant="outline"
          disabled={currentPage >= totalPages}
          onClick={() =>
            setCurrentPage(prev => Math.min(totalPages, prev + 1))
          }
        >
          Next
        </Button>
      </div>
      {/* Results Info */}
      <p className="text-sm text-muted-foreground">
        Showing {filteredAndSorted.length} of {data.length} forecasts
      </p>
    </div>
  );
}
