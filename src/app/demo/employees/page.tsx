"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useDemoStore } from "@/features/demo/context/demo-store";

export default function DemoEmployeesPage() {
  const { employees } = useDemoStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#063D32]">Demo Xodimlar</h1>
        <p className="mt-1 text-sm text-[#5B6B65]">Jamoa va vazifalar taqsimoti (Namuna).</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {employees.map((e) => (
          <Card key={e.id} className="p-5 space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#102820]">{e.fullName}</h2>
              <Badge variant="default">{e.role}</Badge>
            </div>
            <p className="text-xs text-[#5B6B65]">{e.branch}</p>
            <div className="flex gap-4 pt-2 text-xs font-semibold">
              <span>Faol: {e.activeTasks}</span>
              <span className="text-[#10B981]">Bajarilgan: {e.completedTasks}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
