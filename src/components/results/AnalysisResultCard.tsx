import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, FileText, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VerdictBadge } from "./VerdictBadge";
import { ConfidenceGauge } from "./ConfidenceGauge";
import { ForensicDetailsPanel } from "./ForensicDetailsPanel";
import { HeatmapOverlay } from "./HeatmapOverlay";
import type { AnalysisResult } from "@/lib/types";

interface AnalysisResultCardProps {
  result: AnalysisResult;
}

export function AnalysisResultCard({ result }: AnalysisResultCardProps) {
  const [showHeatmap, setShowHeatmap] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="overflow-hidden">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Analysis Results</CardTitle>
            <VerdictBadge verdict={result.verdict} size="lg" />
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Metrics */}
          <div className="grid gap-4 sm:grid-cols-2">
            <ConfidenceGauge
              value={result.confidenceScore}
              label="Authenticity Confidence"
            />
            <ConfidenceGauge
              value={result.deepfakeProbability}
              label="Deepfake Probability"
              invertColors
            />
          </div>

          <Tabs defaultValue="heatmap" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="heatmap">Heatmap</TabsTrigger>
              <TabsTrigger value="forensics">Forensics</TabsTrigger>
              <TabsTrigger value="report">AI Report</TabsTrigger>
            </TabsList>

            <TabsContent value="heatmap" className="mt-4 space-y-4">
              {result.heatmapData && (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Manipulation probability overlay
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowHeatmap(!showHeatmap)}
                      className="gap-2"
                    >
                      {showHeatmap ? (
                        <>
                          <EyeOff className="h-4 w-4" />
                          Hide Heatmap
                        </>
                      ) : (
                        <>
                          <Eye className="h-4 w-4" />
                          Show Heatmap
                        </>
                      )}
                    </Button>
                  </div>
                  <HeatmapOverlay
                    imageUrl={result.imageUrl}
                    heatmapData={result.heatmapData}
                    showHeatmap={showHeatmap}
                  />
                  <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <div className="h-3 w-3 rounded-full bg-success" />
                      Low probability
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="h-3 w-3 rounded-full bg-warning" />
                      Medium
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="h-3 w-3 rounded-full bg-destructive" />
                      High probability
                    </div>
                  </div>
                </>
              )}
            </TabsContent>

            <TabsContent value="forensics" className="mt-4">
              {result.forensicDetails && (
                <ForensicDetailsPanel details={result.forensicDetails} />
              )}
            </TabsContent>

            <TabsContent value="report" className="mt-4">
              {result.aiForensicReport && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <FileText className="h-4 w-4" />
                    AI-Generated Forensic Analysis
                  </div>
                  <div className="rounded-lg bg-muted/50 p-4 text-sm leading-relaxed whitespace-pre-wrap">
                    {result.aiForensicReport}
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </motion.div>
  );
}
