import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Trash2, Search, Filter, BarChart3 } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { VerdictBadge } from "@/components/results/VerdictBadge";
import { getAnalysisHistory, deleteAnalysis } from "@/lib/analysis-service";
import type { AnalysisResult, Verdict, AnalysisStats } from "@/lib/types";
import { toast } from "sonner";
import { format } from "date-fns";

export default function History() {
  const [analyses, setAnalyses] = useState<AnalysisResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [verdictFilter, setVerdictFilter] = useState<Verdict | "all">("all");

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    setLoading(true);
    const data = await getAnalysisHistory();
    setAnalyses(data);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    const success = await deleteAnalysis(id);
    if (success) {
      setAnalyses((prev) => prev.filter((a) => a.id !== id));
      toast.success("Analysis deleted");
    } else {
      toast.error("Failed to delete analysis");
    }
  };

  const filteredAnalyses = analyses.filter((a) => {
    const matchesSearch = a.imageName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesVerdict = verdictFilter === "all" || a.verdict === verdictFilter;
    return matchesSearch && matchesVerdict;
  });

  const stats: AnalysisStats = {
    totalScans: analyses.length,
    realCount: analyses.filter((a) => a.verdict === "real").length,
    suspiciousCount: analyses.filter((a) => a.verdict === "suspicious").length,
    fakeCount: analyses.filter((a) => a.verdict === "fake").length,
    averageConfidence:
      analyses.length > 0
        ? analyses.reduce((sum, a) => sum + a.confidenceScore, 0) / analyses.length
        : 0,
  };

  return (
    <Layout>
      <div className="container py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Analysis History</h1>
          <p className="text-muted-foreground">
            View and manage your past deepfake analyses
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <BarChart3 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.totalScans}</p>
                  <p className="text-sm text-muted-foreground">Total Scans</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-success/10">
                  <div className="h-5 w-5 rounded-full bg-success" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.realCount}</p>
                  <p className="text-sm text-muted-foreground">Likely Real</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-warning/10">
                  <div className="h-5 w-5 rounded-full bg-warning" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.suspiciousCount}</p>
                  <p className="text-sm text-muted-foreground">Suspicious</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-destructive/10">
                  <div className="h-5 w-5 rounded-full bg-destructive" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.fakeCount}</p>
                  <p className="text-sm text-muted-foreground">Likely Fake</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by filename..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select
                value={verdictFilter}
                onValueChange={(v) => setVerdictFilter(v as Verdict | "all")}
              >
                <SelectTrigger className="w-full sm:w-[180px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by verdict" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Verdicts</SelectItem>
                  <SelectItem value="real">Likely Real</SelectItem>
                  <SelectItem value="suspicious">Suspicious</SelectItem>
                  <SelectItem value="fake">Likely Fake</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Analysis List */}
        {loading ? (
          <div className="text-center py-12 text-muted-foreground">
            Loading history...
          </div>
        ) : filteredAnalyses.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              {analyses.length === 0
                ? "No analyses yet. Start by analyzing an image!"
                : "No analyses match your filters"}
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {filteredAnalyses.map((analysis, i) => (
              <motion.div
                key={analysis.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="overflow-hidden hover:border-primary/30 transition-colors">
                  <div className="flex items-center gap-4 p-4">
                    <div className="h-16 w-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <img
                        src={analysis.imageUrl}
                        alt={analysis.imageName}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-medium truncate">{analysis.imageName}</h3>
                        <VerdictBadge verdict={analysis.verdict} size="sm" />
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>
                          {format(analysis.createdAt, "MMM d, yyyy 'at' h:mm a")}
                        </span>
                        <span>
                          Confidence: {analysis.confidenceScore.toFixed(1)}%
                        </span>
                        <span>
                          Deepfake: {analysis.deepfakeProbability.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(analysis.id)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
