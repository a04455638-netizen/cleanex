import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatUzs } from "@/features/dashboard/utils/format";

const demoServices = [
  { name: "Gilam yuvish (Standart)", unit: "m²", price: 20000 },
  { name: "Parda va tyul yuvish", unit: "kg", price: 25000 },
  { name: "Yumshoq mebel (3 o'rinli)", unit: "dona", price: 150000 },
  { name: "Matras tozalash", unit: "dona", price: 180000 },
  { name: "Kimyoviy tozalash", unit: "dona", price: 65000 },
];

export default function DemoServicesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#063D32]">Demo Xizmatlar va Narxlar</h1>
        <p className="mt-1 text-sm text-[#5B6B65]">Namuna tariflar (UZS).</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {demoServices.map((s) => (
          <Card key={s.name} className="p-5 space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#102820]">{s.name}</h2>
              <Badge variant="default">{s.unit}</Badge>
            </div>
            <p className="text-xl font-extrabold text-[#063D32]">{formatUzs(s.price)}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
