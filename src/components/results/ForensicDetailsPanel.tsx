import { ChevronDown, Fingerprint, Image, Scan, User } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import type { ForensicDetails } from "@/lib/types";

interface ForensicDetailsPanelProps {
  details: ForensicDetails;
}

export function ForensicDetailsPanel({ details }: ForensicDetailsPanelProps) {
  return (
    <Accordion type="multiple" className="w-full">
      <AccordionItem value="noise">
        <AccordionTrigger className="text-sm">
          <div className="flex items-center gap-2">
            <Fingerprint className="h-4 w-4 text-primary" />
            Noise Pattern Analysis
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Consistency Score</span>
              <span className="font-medium">
                {(details.noiseAnalysis.consistency * 100).toFixed(1)}%
              </span>
            </div>
            {details.noiseAnalysis.anomalies.length > 0 && (
              <div>
                <span className="text-muted-foreground">Detected Anomalies:</span>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {details.noiseAnalysis.anomalies.map((anomaly, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {anomaly}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="compression">
        <AccordionTrigger className="text-sm">
          <div className="flex items-center gap-2">
            <Image className="h-4 w-4 text-primary" />
            Compression Artifacts
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Artifact Level</span>
              <Badge
                variant={
                  details.compressionArtifacts.level === "low"
                    ? "secondary"
                    : details.compressionArtifacts.level === "medium"
                    ? "outline"
                    : "destructive"
                }
              >
                {details.compressionArtifacts.level.toUpperCase()}
              </Badge>
            </div>
            <p className="text-muted-foreground">
              {details.compressionArtifacts.description}
            </p>
          </div>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="edges">
        <AccordionTrigger className="text-sm">
          <div className="flex items-center gap-2">
            <Scan className="h-4 w-4 text-primary" />
            Edge Analysis
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Edge Sharpness</span>
              <span className="font-medium">
                {(details.edgeAnalysis.sharpness * 100).toFixed(1)}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Blending Detected</span>
              <Badge
                variant={
                  details.edgeAnalysis.blendingDetected ? "destructive" : "secondary"
                }
              >
                {details.edgeAnalysis.blendingDetected ? "Yes" : "No"}
              </Badge>
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>

      {details.faceDetection && (
        <AccordionItem value="faces">
          <AccordionTrigger className="text-sm">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              Face Detection
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Faces Found</span>
                <span className="font-medium">
                  {details.faceDetection.facesFound}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Landmarks Detected</span>
                <span className="font-medium">
                  {details.faceDetection.landmarks.length}
                </span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      )}

      {details.metadata && (
        <AccordionItem value="metadata">
          <AccordionTrigger className="text-sm">
            <div className="flex items-center gap-2">
              <Image className="h-4 w-4 text-primary" />
              Image Metadata
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Format</span>
                <span className="font-medium">{details.metadata.format}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Dimensions</span>
                <span className="font-medium">
                  {details.metadata.dimensions.width} ×{" "}
                  {details.metadata.dimensions.height}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">EXIF Data</span>
                <Badge variant={details.metadata.hasExif ? "secondary" : "outline"}>
                  {details.metadata.hasExif ? "Present" : "Not Found"}
                </Badge>
              </div>
              {details.metadata.creationTool && (
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Creation Tool</span>
                  <span className="font-medium">
                    {details.metadata.creationTool}
                  </span>
                </div>
              )}
            </div>
          </AccordionContent>
        </AccordionItem>
      )}
    </Accordion>
  );
}
