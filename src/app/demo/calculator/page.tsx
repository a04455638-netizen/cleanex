import { SmartCalculator } from "@/features/pricing/components/smart-calculator";

export default function DemoCalculatorPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#063D32] sm:text-3xl">
          Aqlli narx kalkulyatori (Demo)
        </h1>
        <p className="mt-1 text-sm text-[#5B6B65]">
          Gilam, parda va mebel tozalash narxlarini real vaqtda hisoblang.
        </p>
      </div>
      <SmartCalculator />
    </div>
  );
}
