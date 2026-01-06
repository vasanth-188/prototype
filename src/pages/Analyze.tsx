import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ImageUpload } from "@/components/upload/ImageUpload";
import { AnalysisResultCard } from "@/components/results/AnalysisResultCard";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { analyzeImage, type AnalysisProgress } from "@/lib/analysis-service";
import type { AnalysisResult } from "@/lib/types";
import { toast } from "sonner";

export default function Analyze() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState<AnalysisProgress | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleImageSelect = useCallback(async (file: File, preview: string) => {
    setIsAnalyzing(true);
    setResult(null);
    setProgress({
      stage: "loading-model",
      progress: 0,
      message: "Initializing...",
    });

    try {
      const analysisResult = await analyzeImage(preview, file.name, setProgress);
      setResult(analysisResult);
      toast.success("Analysis complete!", {
        description: `Verdict: ${analysisResult.verdict.toUpperCase()}`,
      });
    } catch (error) {
      console.error("Analysis failed:", error);
      toast.error("Analysis failed", {
        description: error instanceof Error ? error.message : "Please try again",
      });
    } finally {
      setIsAnalyzing(false);
      setProgress(null);
    }
  }, []);

  return (
    <Layout>
      <div className="container py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Analyze Image</h1>
          <p className="text-muted-foreground">
            Upload an image to detect potential deepfake manipulation
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Upload Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Upload Image</CardTitle>
              </CardHeader>
              <CardContent>
                <ImageUpload
                  onImageSelect={handleImageSelect}
                  isAnalyzing={isAnalyzing}
                />
              </CardContent>
            </Card>

            {/* Progress */}
            {progress && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Loader2 className="h-5 w-5 animate-spin text-primary" />
                      <span className="font-medium">{progress.message}</span>
                    </div>
                    <Progress value={progress.progress} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-2 text-right">
                      {progress.progress.toFixed(0)}%
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>

          {/* Results Section */}
          <div>
            {result ? (
              <AnalysisResultCard result={result} />
            ) : (
              <Card className="h-full min-h-[400px] flex items-center justify-center">
                <CardContent className="text-center text-muted-foreground">
                  <p>Upload an image to see analysis results</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
