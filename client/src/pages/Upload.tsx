import { useState, useRef } from "react";
import { Upload as UploadIcon, FileText, CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { useProcessPdf } from "@/hooks/use-api";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";

export default function Upload() {
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { mutate: processPdf, isPending, isSuccess, data } = useProcessPdf();
  const [, setLocation] = useLocation();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (!file) return;
    // In a real app, we'd send the actual file. 
    // The mock backend will generate a fake set based on the upload.
    processPdf(file);
  };

  return (
    <div className="px-6 py-4 flex flex-col h-full">
      <header className="mb-8">
        <h1 className="text-2xl font-display font-bold text-foreground mb-2">Create Set</h1>
        <p className="text-sm text-muted-foreground">Upload a PDF practice set or PYQ. Our AI will extract and map the questions automatically.</p>
      </header>

      <div className="flex-1 flex flex-col justify-center pb-12">
        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div 
              key="upload-zone"
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col h-full"
            >
              {/* Upload Zone */}
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`flex-1 border-2 border-dashed rounded-3xl flex flex-col items-center justify-center p-8 text-center transition-colors cursor-pointer active:scale-[0.98] ${
                  file ? 'border-primary/50 bg-primary/5' : 'border-border bg-card hover:bg-secondary/50'
                }`}
              >
                <input 
                  type="file" 
                  accept=".pdf" 
                  className="hidden" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                />
                
                {file ? (
                  <>
                    <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                      <FileText className="w-8 h-8" />
                    </div>
                    <h3 className="font-semibold text-lg mb-1">{file.name}</h3>
                    <p className="text-sm text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 bg-secondary text-muted-foreground rounded-full flex items-center justify-center mb-4">
                      <UploadIcon className="w-8 h-8" />
                    </div>
                    <h3 className="font-semibold text-lg mb-1">Tap to browse PDF</h3>
                    <p className="text-sm text-muted-foreground">Max file size 10MB</p>
                  </>
                )}
              </div>

              {/* Action Button */}
              <button
                onClick={handleUpload}
                disabled={!file || isPending}
                className={`mt-6 w-full py-4 rounded-2xl font-semibold text-lg flex items-center justify-center transition-all duration-300 ${
                  file && !isPending
                    ? 'bg-primary text-white shadow-lg shadow-primary/30 active:scale-[0.98]' 
                    : 'bg-secondary text-muted-foreground cursor-not-allowed'
                }`}
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Processing AI...
                  </>
                ) : (
                  'Generate Questions'
                )}
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key="success-zone"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center"
            >
              <div className="w-24 h-24 bg-success/10 text-success rounded-full flex items-center justify-center mb-6 shadow-inner">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h2 className="text-2xl font-display font-bold mb-2">Extraction Complete!</h2>
              <p className="text-muted-foreground mb-8 px-4">
                We successfully extracted {data?.message?.includes("Mock") ? "10" : "multiple"} questions from your PDF.
              </p>
              
              <button
                onClick={() => setLocation(`/quiz/${data?.practiceSetId}`)}
                className="w-full py-4 rounded-2xl bg-foreground text-background font-semibold text-lg flex items-center justify-center shadow-lg active:scale-[0.98] transition-all"
              >
                Start Practice Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
