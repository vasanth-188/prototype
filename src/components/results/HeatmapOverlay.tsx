import { useEffect, useRef } from "react";
import type { HeatmapData } from "@/lib/types";

interface HeatmapOverlayProps {
  imageUrl: string;
  heatmapData: HeatmapData;
  showHeatmap: boolean;
}

export function HeatmapOverlay({
  imageUrl,
  heatmapData,
  showHeatmap,
}: HeatmapOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!showHeatmap || !canvasRef.current || !imageRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imageRef.current;
    
    const drawHeatmap = () => {
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw heatmap regions
      heatmapData.regions.forEach((region) => {
        const scaleX = canvas.width / heatmapData.width;
        const scaleY = canvas.height / heatmapData.height;

        const x = region.x * scaleX;
        const y = region.y * scaleY;
        const width = region.width * scaleX;
        const height = region.height * scaleY;

        // Create gradient based on probability
        const gradient = ctx.createRadialGradient(
          x + width / 2,
          y + height / 2,
          0,
          x + width / 2,
          y + height / 2,
          Math.max(width, height) / 2
        );

        const alpha = region.probability * 0.6;
        const hue = (1 - region.probability) * 120; // Red to green

        gradient.addColorStop(0, `hsla(${hue}, 100%, 50%, ${alpha})`);
        gradient.addColorStop(1, `hsla(${hue}, 100%, 50%, 0)`);

        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, width, height);
      });
    };

    if (img.complete) {
      drawHeatmap();
    } else {
      img.onload = drawHeatmap;
    }
  }, [heatmapData, showHeatmap]);

  return (
    <div className="relative w-full aspect-video bg-muted/50 rounded-lg overflow-hidden">
      <img
        ref={imageRef}
        src={imageUrl}
        alt="Analyzed image"
        className="absolute inset-0 w-full h-full object-contain"
      />
      {showHeatmap && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-contain pointer-events-none"
          style={{ mixBlendMode: "multiply" }}
        />
      )}
    </div>
  );
}
