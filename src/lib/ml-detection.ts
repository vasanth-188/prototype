import { env, pipeline } from "@huggingface/transformers";

// Configure transformers.js
env.allowLocalModels = false;
env.useBrowserCache = true;

let classifierInstance: any = null;

export async function initializeMLModel(onProgress?: (progress: number) => void) {
  if (classifierInstance) return classifierInstance;

  try {
    // Using a lightweight image classification model for deepfake detection
    // In production, you'd use a specialized deepfake detection model
    classifierInstance = await pipeline(
      "image-classification",
      "Xenova/vit-base-patch16-224",
      {
        progress_callback: (progress: any) => {
          if (onProgress && progress.progress) {
            onProgress(progress.progress);
          }
        },
      }
    );
    return classifierInstance;
  } catch (error) {
    console.error("Failed to initialize ML model:", error);
    throw error;
  }
}

export interface MLAnalysisResult {
  modelName: string;
  processingTimeMs: number;
  predictions: Array<{
    label: string;
    score: number;
  }>;
  deepfakeProbability: number;
  confidenceScore: number;
}

export async function analyzeImageWithML(
  imageData: string,
  onProgress?: (progress: number) => void
): Promise<MLAnalysisResult> {
  const startTime = performance.now();

  // Initialize or get existing classifier
  const classifier = await initializeMLModel(onProgress);

  // Run classification
  const results = await classifier(imageData, { topk: 5 });

  const endTime = performance.now();

  // For a research demo, we'll simulate deepfake probability
  // based on model confidence patterns
  // In production, you'd use a dedicated deepfake detection model
  const topScore = results[0]?.score || 0;
  const scoreVariance = calculateVariance(results.map((r: any) => r.score));

  // Higher variance and lower top confidence often indicates manipulation
  const manipulationIndicator = Math.min(1, scoreVariance * 3 + (1 - topScore) * 0.5);
  const deepfakeProbability = manipulationIndicator * 100;
  const confidenceScore = 100 - deepfakeProbability;

  return {
    modelName: "ViT-base-patch16-224",
    processingTimeMs: endTime - startTime,
    predictions: results.map((r: any) => ({
      label: r.label,
      score: r.score,
    })),
    deepfakeProbability,
    confidenceScore,
  };
}

function calculateVariance(values: number[]): number {
  if (values.length === 0) return 0;
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const squareDiffs = values.map((value) => Math.pow(value - mean, 2));
  return Math.sqrt(squareDiffs.reduce((a, b) => a + b, 0) / values.length);
}

export function generateHeatmapData(width: number, height: number, probability: number) {
  const regions = [];
  const gridSize = 4;
  const cellWidth = width / gridSize;
  const cellHeight = height / gridSize;

  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      // Simulate manipulation detection with higher probability in center/face regions
      const centerBias = 1 - (Math.abs(i - gridSize / 2) + Math.abs(j - gridSize / 2)) / gridSize;
      const regionProbability = probability * (0.5 + centerBias * 0.5 + Math.random() * 0.3);

      regions.push({
        x: i * cellWidth,
        y: j * cellHeight,
        width: cellWidth,
        height: cellHeight,
        probability: Math.min(1, regionProbability / 100),
      });
    }
  }

  return { width, height, regions };
}
