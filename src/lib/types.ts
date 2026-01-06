export type Verdict = 'real' | 'suspicious' | 'fake';

export interface AnalysisResult {
  id: string;
  createdAt: Date;
  imageUrl: string;
  imageName: string;
  verdict: Verdict;
  confidenceScore: number;
  deepfakeProbability: number;
  mlResults?: MLResults;
  aiForensicReport?: string;
  forensicDetails?: ForensicDetails;
  heatmapData?: HeatmapData;
}

export interface MLResults {
  modelName: string;
  processingTimeMs: number;
  predictions: Array<{
    label: string;
    score: number;
  }>;
}

export interface ForensicDetails {
  noiseAnalysis: {
    consistency: number;
    anomalies: string[];
  };
  compressionArtifacts: {
    level: 'low' | 'medium' | 'high';
    description: string;
  };
  edgeAnalysis: {
    sharpness: number;
    blendingDetected: boolean;
  };
  faceDetection?: {
    facesFound: number;
    landmarks: Array<{
      x: number;
      y: number;
      type: string;
    }>;
  };
  metadata?: {
    format: string;
    dimensions: { width: number; height: number };
    hasExif: boolean;
    creationTool?: string;
  };
}

export interface HeatmapData {
  width: number;
  height: number;
  regions: Array<{
    x: number;
    y: number;
    width: number;
    height: number;
    probability: number;
  }>;
}

export interface AnalysisStats {
  totalScans: number;
  realCount: number;
  suspiciousCount: number;
  fakeCount: number;
  averageConfidence: number;
}
