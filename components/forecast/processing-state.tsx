'use client';

import { useEffect, useState } from 'react';
import { CheckCircle } from 'lucide-react';

interface ProcessingStage {
  name: string;
  completed: boolean;
}

interface ProcessingStateProps {
  stages?: string[];
  estimatedTime?: number;
}

export function ProcessingState({
  stages = [
    'Preparing dataset',
    'Analyzing historical patterns',
    'Generating demand forecast',
    'Creating inventory insights',
  ],
  estimatedTime = 2000,
}: ProcessingStateProps) {
  const [processedStages, setProcessedStages] = useState<ProcessingStage[]>(
    stages.map(stage => ({ name: stage, completed: false }))
  );
  const [currentProgress, setCurrentProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProgress(prev => {
        if (prev >= 100) return 100;
        return prev + Math.random() * 15;
      });
    }, 300);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const stagesPercentage = 100 / stages.length;
    const newProcessedStages = stages.map((stage, index) => ({
      name: stage,
      completed: currentProgress >= (index + 1) * stagesPercentage,
    }));
    setProcessedStages(newProcessedStages);
  }, [currentProgress, stages]);

  return (
    <div className="w-full space-y-8">
      {/* Main Progress Bar */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-foreground">Processing your data</p>
          <p className="text-sm text-muted-foreground">{Math.round(Math.min(currentProgress, 99))}%</p>
        </div>
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-accent to-accent-cyan rounded-full transition-all duration-300"
            style={{ width: `${Math.min(currentProgress, 99)}%` }}
          />
        </div>
      </div>

      {/* Processing Stages */}
      <div className="space-y-3">
        {processedStages.map((stage, index) => (
          <div key={index} className="flex items-start gap-3">
            <div
              className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                stage.completed
                  ? 'bg-status text-white'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {stage.completed ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <div className="w-2 h-2 bg-current rounded-full animate-pulse" />
              )}
            </div>
            <div className="flex-1 pt-1">
              <p
                className={`text-sm font-medium transition-colors ${
                  stage.completed
                    ? 'text-foreground'
                    : 'text-muted-foreground'
                }`}
              >
                {stage.name}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Estimated Time */}
      <div className="p-4 rounded-lg bg-muted/50 border border-muted">
        <p className="text-sm text-muted-foreground">
          ⏱ Estimated time: ~{Math.round(estimatedTime / 1000)}s
        </p>
      </div>
    </div>
  );
}
