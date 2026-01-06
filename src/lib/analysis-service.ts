import { supabase } from "@/integrations/supabase/client";
import { analyzeImageWithML, generateHeatmapData, type MLAnalysisResult } from "./ml-detection";
import type { AnalysisResult, Verdict, ForensicDetails, HeatmapData, MLResults } from "./types";

export interface AnalysisProgress {
  stage: "loading-model" | "analyzing-ml" | "analyzing-ai" | "complete";
  progress: number;
  message: string;
}

export async function analyzeImage(
  imageData: string,
  imageName: string,
  onProgress?: (progress: AnalysisProgress) => void
): Promise<AnalysisResult> {
  try {
    // Stage 1: ML Analysis
    onProgress?.({
      stage: "loading-model",
      progress: 10,
      message: "Loading ML model...",
    });

    const mlResults = await analyzeImageWithML(imageData, (p) => {
      onProgress?.({
        stage: "loading-model",
        progress: 10 + p * 0.3,
        message: "Loading ML model...",
      });
    });

    onProgress?.({
      stage: "analyzing-ml",
      progress: 50,
      message: "Running deepfake detection...",
    });

    // Stage 2: AI Forensic Analysis
    onProgress?.({
      stage: "analyzing-ai",
      progress: 60,
      message: "Generating forensic analysis...",
    });

    let aiForensicReport: string | undefined;
    let forensicDetails: ForensicDetails | undefined;

    try {
      const { data, error } = await supabase.functions.invoke("analyze-forensics", {
        body: { imageBase64: imageData, mlResults },
      });

      if (error) {
        console.error("Forensic analysis error:", error);
      } else {
        aiForensicReport = data.forensicReport;
        forensicDetails = data.forensicDetails;
      }
    } catch (err) {
      console.error("Failed to get AI analysis:", err);
    }

    onProgress?.({
      stage: "analyzing-ai",
      progress: 90,
      message: "Finalizing results...",
    });

    // Generate heatmap data
    const img = new Image();
    await new Promise<void>((resolve) => {
      img.onload = () => resolve();
      img.src = imageData;
    });
    
    const heatmapData = generateHeatmapData(
      img.naturalWidth,
      img.naturalHeight,
      mlResults.deepfakeProbability
    );

    // Determine verdict
    const verdict: Verdict = 
      mlResults.deepfakeProbability >= 60 ? "fake" :
      mlResults.deepfakeProbability >= 30 ? "suspicious" : "real";

    // Create result
    const result: AnalysisResult = {
      id: crypto.randomUUID(),
      createdAt: new Date(),
      imageUrl: imageData,
      imageName,
      verdict,
      confidenceScore: mlResults.confidenceScore,
      deepfakeProbability: mlResults.deepfakeProbability,
      mlResults: {
        modelName: mlResults.modelName,
        processingTimeMs: mlResults.processingTimeMs,
        predictions: mlResults.predictions,
      },
      aiForensicReport,
      forensicDetails,
      heatmapData,
    };

    // Save to database
    try {
      const { error: insertError } = await supabase.from("analyses").insert([{
        image_url: imageData,
        image_name: imageName,
        verdict: result.verdict,
        confidence_score: result.confidenceScore,
        deepfake_probability: result.deepfakeProbability,
        ml_results: JSON.parse(JSON.stringify(result.mlResults ?? null)),
        ai_forensic_report: result.aiForensicReport ?? null,
        forensic_details: JSON.parse(JSON.stringify(result.forensicDetails ?? null)),
        heatmap_data: JSON.parse(JSON.stringify(result.heatmapData ?? null)),
      }]);
      if (insertError) {
        console.error("Failed to save analysis:", insertError);
      }
    } catch (err) {
      console.error("Failed to save analysis:", err);
    }

    onProgress?.({
      stage: "complete",
      progress: 100,
      message: "Analysis complete!",
    });

    return result;
  } catch (error) {
    console.error("Analysis failed:", error);
    throw error;
  }
}

export async function getAnalysisHistory(): Promise<AnalysisResult[]> {
  const { data, error } = await supabase
    .from("analyses")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    console.error("Failed to fetch history:", error);
    return [];
  }

  return data.map((row) => ({
    id: row.id,
    createdAt: new Date(row.created_at),
    imageUrl: row.image_url,
    imageName: row.image_name,
    verdict: row.verdict as Verdict,
    confidenceScore: Number(row.confidence_score),
    deepfakeProbability: Number(row.deepfake_probability),
    mlResults: row.ml_results as unknown as MLResults | undefined,
    aiForensicReport: row.ai_forensic_report || undefined,
    forensicDetails: row.forensic_details as unknown as ForensicDetails | undefined,
    heatmapData: row.heatmap_data as unknown as HeatmapData | undefined,
  }));
}

export async function deleteAnalysis(id: string): Promise<boolean> {
  const { error } = await supabase.from("analyses").delete().eq("id", id);
  return !error;
}
