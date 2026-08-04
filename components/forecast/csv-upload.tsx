'use client';

import { Upload, FileText, X, Check } from 'lucide-react';
import { useState, useRef } from 'react';
interface CSVUploadProps {
  onFileSelect: (file: File, preview: any[]) => void;
  loading?: boolean;
}

export function CSVUpload({ onFileSelect, loading = false }: CSVUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [preview, setPreview] = useState<any[] | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const parseCSV = (text: string) => {
    const lines = text.split('\n').filter(line => line.trim());
    const headers = lines[0].split(',').map(h => h.trim());
    const rows = lines.slice(1, 6).map(line => {
      const values = line.split(',').map(v => v.trim());
      return Object.fromEntries(headers.map((h, i) => [h, values[i]]));
    });
    return rows;
  };

  const handleFile = (f: File) => {
    if (!f.name.endsWith('.csv')) {
      alert('Please upload a CSV file');
      return;
    }

    setFile(f);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const rows = parseCSV(text);
      setPreview(rows);
      onFileSelect(f, rows);
    };
    reader.readAsText(f);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(e.type === 'dragenter' || e.type === 'dragover');
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) handleFile(droppedFile);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) handleFile(selectedFile);
  };

  const removeFile = () => {
    setFile(null);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  if (file && preview) {
    return (
      <div className="space-y-4">
        {/* File Info */}
        <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-card">
          <FileText className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
          <div className="flex-1">
            <div className="font-medium text-foreground">{file.name}</div>
            <div className="text-sm text-muted-foreground">
              {file.size} bytes • {preview.length} rows
            </div>
          </div>
          <button
            onClick={removeFile}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Preview Table */}
        <div className="border border-border rounded-lg overflow-hidden bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  {Object.keys(preview[0] || {}).map(key => (
                    <th key={key} className="px-4 py-2 text-left font-medium text-muted-foreground">
                      {key}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {preview.map((row, i) => (
                  <tr key={i} className="border-t border-border hover:bg-muted/50 transition-colors">
                    {Object.values(row).map((val, j) => (
                      <td key={j} className="px-4 py-2 text-foreground">
                        {String(val)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    );
  }

  return (
    <div
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      onClick={handleClick}
      className={`relative border-2 border-dashed rounded-lg p-8 transition-all cursor-pointer ${isDragActive
        ? 'border-accent bg-accent/5'
        : 'border-border bg-card hover:border-accent/50 hover:bg-muted/30'
        }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        onChange={handleInputChange}
        className="hidden"
      />

      <div className="flex flex-col items-center justify-center gap-3">
        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-accent/10">
          <Upload className="w-6 h-6 text-accent" />
        </div>
        <div className="text-center">
          <p className="font-medium text-foreground">
            {isDragActive ? 'Drop your CSV file here' : 'Drag and drop your CSV file'}
          </p>
          <p className="text-sm text-muted-foreground mt-1">or click to browse</p>
        </div>
        <div className="text-xs text-muted-foreground">CSV • date, store, item, sales</div>
      </div>
    </div>
  );
}
