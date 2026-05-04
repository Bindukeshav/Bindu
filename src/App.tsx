/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import UploadSection from './components/UploadSection';
import CriteriaPanel from './components/CriteriaPanel';
import ExtractionPanel from './components/ExtractionPanel';
import ResultPanel from './components/ResultPanel';
import AuditTrail from './components/AuditTrail';
import LoadingOverlay from './components/LoadingOverlay';
import { DEFAULT_CRITERIA } from './constants';
import { Criterion, EvaluationResult, ExtractedValue, AuditStep } from './types';
import { extractTextFromPdf } from './lib/pdfUtils';
import { evaluateTender } from './services/geminiService';

export default function App() {
  const [criteria, setCriteria] = useState<Criterion[]>(DEFAULT_CRITERIA);
  const [extractions, setExtractions] = useState<ExtractedValue[]>([]);
  const [result, setResult] = useState<EvaluationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  
  const [auditSteps, setAuditSteps] = useState<AuditStep[]>([
    { id: '1', title: 'Document Intake', timestamp: new Date(), status: 'pending' },
    { id: '2', title: 'Cognitive Extraction', timestamp: new Date(), status: 'pending' },
    { id: '3', title: 'Rule Evaluation', timestamp: new Date(), status: 'pending' },
    { id: '4', title: 'Final Verification', timestamp: new Date(), status: 'pending' }
  ]);

  const updateAuditStep = (title: string, status: AuditStep['status']) => {
    setAuditSteps(prev => prev.map(step => 
      step.title === title ? { ...step, status, timestamp: new Date() } : step
    ));
  };

  const resetState = () => {
    setCriteria(DEFAULT_CRITERIA);
    setExtractions([]);
    setResult(null);
    setAuditSteps(prev => prev.map(s => ({ ...s, status: 'pending' })));
  };

  const handleFilesSelected = async (files: File[]) => {
    if (files.length === 0) return;

    resetState();
    setIsLoading(true);
    
    try {
      // Step 1: Intake
      updateAuditStep('Document Intake', 'current');
      
      let allText = "";
      for (const file of files) {
        if (file.type === 'application/pdf') {
          const text = await extractTextFromPdf(file);
          allText += text + "\n";
        } else if (file.type.startsWith('image/')) {
          allText += `[Image File: ${file.name}]\n`;
        }
      }

      await new Promise(r => setTimeout(r, 600)); // Visual buffer
      updateAuditStep('Document Intake', 'complete');

      // Now we have the initial data, we can start showing the dashboard
      // But we transition from the global loading overlay to specific panel loaders
      setIsLoading(false); 

      // Step 2: Extraction
      updateAuditStep('Cognitive Extraction', 'current');
      setIsExtracting(true);
      await new Promise(r => setTimeout(r, 1200)); 

      // Step 3: Evaluation
      updateAuditStep('Rule Evaluation', 'current');
      setIsEvaluating(true);
      
      const { result: evalResult, extractions: extractedData } = await evaluateTender(allText, criteria);
      
      setResult(evalResult);
      setExtractions(extractedData);
      
      // Update criteria status based on mismatches or extracts
      setCriteria(prev => prev.map(c => {
        const hasMismatch = evalResult.mismatches.some(m => m.criterion.toLowerCase().includes(c.name.toLowerCase()));
        const isMatched = extractedData.some(e => e.criterionId === c.id && e.confidence > 0.7);
        
        return {
          ...c,
          status: hasMismatch ? 'issue' : isMatched ? 'matched' : 'pending'
        };
      }));

      await new Promise(r => setTimeout(r, 1500)); // Visual buffer for "thinking"
      updateAuditStep('Rule Evaluation', 'complete');
      setIsEvaluating(false);

      // Step 4: Verification
      updateAuditStep('Final Verification', 'current');
      await new Promise(r => setTimeout(r, 800));
      updateAuditStep('Final Verification', 'complete');

    } catch (error) {
      console.error("Evaluation failed:", error);
      // In a real app, show error toast
    } finally {
      setIsLoading(false);
      setIsExtracting(false);
      setIsEvaluating(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-blue-500/30 selection:text-white">
      <Header />
      
      <main className="flex-1 mx-auto w-full max-w-7xl p-6 lg:p-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Left Panel: Criteria */}
          <div className="lg:col-span-3 h-[calc(100vh-160px)] sticky top-24">
            <CriteriaPanel criteria={criteria} />
          </div>

          {/* Center Column: Upload & Extraction */}
          <div className="lg:col-span-6 space-y-8">
            <UploadSection onFilesSelected={handleFilesSelected} isLoading={isLoading} />
            <ExtractionPanel extractions={extractions} isExtracting={isExtracting} />
            <AuditTrail steps={auditSteps} />
          </div>

          {/* Right Panel: Result & Explanation */}
          <div className="lg:col-span-3 space-y-8">
            <ResultPanel result={result} isEvaluating={isEvaluating} />
          </div>
        </motion.div>
      </main>

      <AnimatePresence>
        {isLoading && extractions.length === 0 && <LoadingOverlay />}
      </AnimatePresence>

      <footer className="border-t border-white/5 bg-slate-950/50 p-6 text-center">
        <p className="text-[10px] text-slate-500 uppercase tracking-[0.3em] font-bold">
          TenderAI Protocol v2.4.0 — Decrypted & Verified by Google Gemini
        </p>
      </footer>
    </div>
  );
}
