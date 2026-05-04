import { useState, useCallback, ChangeEvent, DragEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, FileText, X } from 'lucide-react';
import { cn } from '../lib/utils';

interface UploadSectionProps {
  onFilesSelected: (files: File[]) => void;
  isLoading: boolean;
}

export default function UploadSection({ onFilesSelected, isLoading }: UploadSectionProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const handleDrag = useCallback((e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files) as File[];
      setFiles(prev => [...prev, ...newFiles]);
      onFilesSelected(newFiles);
    }
  }, [onFilesSelected]);

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files) as File[];
      setFiles(prev => [...prev, ...newFiles]);
      onFilesSelected(newFiles);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-500">Upload Center</h2>
        <span className="text-[10px] text-slate-600">Drop your PDFs or images here to begin.</span>
      </div>

      <motion.div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={cn(
          "relative flex h-48 cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed transition-all duration-300",
          isDragging 
            ? "border-blue-500/50 bg-blue-500/5 neon-glow-blue" 
            : "border-white/5 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
        )}
        onClick={() => document.getElementById('file-upload')?.click()}
      >
        <input 
          id="file-upload" 
          type="file" 
          multiple 
          className="hidden" 
          onChange={handleFileInput}
          disabled={isLoading}
        />
        
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5">
          <Upload className={cn("h-6 w-6 transition-colors", isDragging ? "text-blue-400" : "text-slate-400")} />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-slate-200">
            {isDragging ? "Drop your documents here" : "Drag & drop files to evaluate"}
          </p>
          <p className="text-xs text-slate-500 mt-1">or click to browse from your computer</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {files.map((file, i) => (
            <motion.div
              key={`${file.name}-${i}`}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="glass-card flex items-center gap-3 p-3"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                <FileText className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-slate-200">{file.name}</p>
                <p className="text-[10px] text-slate-500">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                className="text-slate-500 hover:text-red-400 transition-colors"
                disabled={isLoading}
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
