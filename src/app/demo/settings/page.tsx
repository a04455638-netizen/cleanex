import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function DemoSettingsPage() {
  return (
    <div className="mx-auto max-w-xl space-y-6">
      <h1 className="text-2xl font-extrabold text-[#063D32]">Demo Sozlamalar</h1>
      <Card className="p-6 space-y-4">
        <Input label="Kompaniya nomi" defaultValue="CLEANIX Demo Company" disabled />
        <Input label="Shahar" defaultValue="Toshkent, O'zbekiston" disabled />
        <Input label="Valyuta" defaultValue="UZS" disabled />
        <Input label="Vaqt mintaqasi" defaultValue="Asia/Tashkent" disabled />
      </Card>
    </div>
  );
}
