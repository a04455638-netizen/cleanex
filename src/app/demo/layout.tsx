import * as React from "react";
import { DemoProvider } from "@/features/demo/context/demo-store";
import { DemoShell } from "@/components/demo/demo-shell";

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DemoProvider>
      <React.Suspense fallback={null}>
        <DemoShell>{children}</DemoShell>
      </React.Suspense>
    </DemoProvider>
  );
}
