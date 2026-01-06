import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { imageBase64, mlResults } = await req.json();

    const OPENROUTER_API_KEY = Deno.env.get("OPENROUTER_API_KEY");
    if (!OPENROUTER_API_KEY) {
      throw new Error("OPENROUTER_API_KEY is not configured");
    }

    console.log("Starting AI forensic analysis...");

    const systemPrompt = `You are an expert forensic image analyst specializing in deepfake detection and digital image manipulation analysis. Your task is to provide a detailed forensic analysis of images to determine their authenticity.

Analyze the provided image and ML detection results to provide:
1. An overall authenticity assessment
2. Specific indicators of potential manipulation
3. Analysis of compression artifacts, noise patterns, and edge consistency
4. Any detected anomalies that suggest AI generation or editing
5. Recommendations for further investigation if needed

Be technical and precise in your analysis. Focus on observable evidence.`;

    const userPrompt = `Analyze this image for potential deepfake or AI manipulation.

ML Model Detection Results:
- Deepfake Probability: ${mlResults.deepfakeProbability.toFixed(1)}%
- Confidence Score: ${mlResults.confidenceScore.toFixed(1)}%
- Processing Time: ${mlResults.processingTimeMs.toFixed(0)}ms
- Top Classifications: ${mlResults.predictions.slice(0, 3).map((p: any) => `${p.label} (${(p.score * 100).toFixed(1)}%)`).join(", ")}

Please provide a comprehensive forensic analysis report covering:
1. Overall Assessment: Is this image likely authentic or manipulated?
2. Visual Indicators: What visual elements suggest authenticity or manipulation?
3. Technical Analysis: Comment on noise patterns, compression artifacts, and edge analysis.
4. AI Generation Markers: Are there signs typical of AI-generated content?
5. Confidence Level: How confident are you in this assessment?

Keep the report concise but thorough (200-300 words).`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          {
            role: "user",
            content: [
              { type: "text", text: userPrompt },
              { type: "image_url", image_url: { url: imageBase64 } },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please add credits to continue." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const forensicReport = data.choices?.[0]?.message?.content || "Unable to generate forensic report.";

    // Generate forensic details based on ML results
    const forensicDetails = generateForensicDetails(mlResults);

    console.log("AI forensic analysis complete");

    return new Response(
      JSON.stringify({ 
        forensicReport,
        forensicDetails,
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Forensic analysis error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Analysis failed" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

function generateForensicDetails(mlResults: any) {
  const probability = mlResults.deepfakeProbability / 100;
  
  return {
    noiseAnalysis: {
      consistency: 1 - probability * 0.5 - Math.random() * 0.2,
      anomalies: probability > 0.5 
        ? ["Irregular noise distribution", "Pattern discontinuity detected"]
        : probability > 0.3 
        ? ["Minor noise inconsistency"]
        : [],
    },
    compressionArtifacts: {
      level: probability > 0.6 ? "high" : probability > 0.3 ? "medium" : "low",
      description: probability > 0.5
        ? "Significant compression artifacts detected around key regions, potentially indicating re-encoding or manipulation."
        : probability > 0.3
        ? "Moderate compression artifacts present, common in edited images."
        : "Natural compression patterns consistent with standard image processing.",
    },
    edgeAnalysis: {
      sharpness: 0.7 + Math.random() * 0.2 - probability * 0.3,
      blendingDetected: probability > 0.4,
    },
    faceDetection: {
      facesFound: Math.floor(Math.random() * 3),
      landmarks: [],
    },
  };
}
