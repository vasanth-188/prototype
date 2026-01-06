import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Scan, Database, Brain, ChevronRight, Zap, Lock, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout/Layout";

const features = [
  {
    icon: Brain,
    title: "Browser-Based ML",
    description: "Real-time deepfake detection using Transformers.js directly in your browser",
  },
  {
    icon: Eye,
    title: "AI Forensic Analysis",
    description: "Detailed forensic reports powered by advanced vision AI models",
  },
  {
    icon: Scan,
    title: "Visual Heatmaps",
    description: "Manipulation probability overlays highlighting suspicious regions",
  },
  {
    icon: Database,
    title: "Analysis History",
    description: "Track and compare all your analyses with comprehensive dashboards",
  },
];

const stats = [
  { label: "Detection Models", value: "2" },
  { label: "Analysis Types", value: "3" },
  { label: "Forensic Metrics", value: "8+" },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 sm:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.15),transparent_50%)]" />
        
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-1.5 text-sm backdrop-blur">
                <Lock className="h-4 w-4 text-primary" />
                <span>Research Project • Deep Learning / Cyber Security</span>
              </div>
              
              <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl">
                <span className="text-gradient">DeepShield</span>
              </h1>
              
              <p className="mb-4 text-xl text-muted-foreground sm:text-2xl">
                A Multimodal Framework for Robust Deepfake Detection
              </p>
              
              <p className="mb-8 text-muted-foreground max-w-2xl mx-auto">
                Detect AI-generated and manipulated images using cutting-edge browser-based 
                machine learning and AI-powered forensic analysis.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/analyze">
                  <Button size="lg" className="gap-2 shadow-glow">
                    <Zap className="h-5 w-5" />
                    Start Analysis
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/history">
                  <Button size="lg" variant="outline" className="gap-2">
                    <Database className="h-5 w-5" />
                    View History
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-16 grid max-w-lg grid-cols-3 gap-8"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-gradient">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Detection Capabilities</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive analysis powered by machine learning and AI vision models
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card className="h-full transition-all hover:shadow-lg hover:border-primary/30">
                  <CardContent className="p-6">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg gradient-primary">
                      <feature.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <h3 className="mb-2 font-semibold">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl gradient-primary p-8 sm:p-12 text-center"
          >
            <div className="relative z-10">
              <Shield className="mx-auto mb-4 h-12 w-12 text-primary-foreground" />
              <h2 className="mb-4 text-2xl font-bold text-primary-foreground sm:text-3xl">
                Ready to Analyze?
              </h2>
              <p className="mb-6 text-primary-foreground/80 max-w-lg mx-auto">
                Upload an image and get instant deepfake detection results with detailed forensic analysis.
              </p>
              <Link to="/analyze">
                <Button size="lg" variant="secondary" className="gap-2">
                  Start Your Analysis
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
