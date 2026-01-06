import { ReactNode } from "react";
import { Header } from "./Header";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <footer className="border-t py-6 bg-muted/30">
        <div className="container text-center text-sm text-muted-foreground">
          <p>DeepShield — Multimodal Deepfake Detection Framework</p>
          <p className="mt-1">Research Project • Deep Learning / Cyber Security</p>
        </div>
      </footer>
    </div>
  );
}
