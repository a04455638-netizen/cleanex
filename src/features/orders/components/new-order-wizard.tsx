"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Trash2, ArrowLeft } from "lucide-react";
import { createOrderAction } from "../actions/order-actions";
import { Button } from "@/components/ui/button";
import { Input, PhoneInput } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { formatUzs } from "@/features/dashboard/utils/format";
import type { CustomerOption, ServiceOption } from "../types";

interface DraftItem {
  serviceId: string;
  itemName: string;
  quantity: number;
  width: string;
  height: string;
  unitPrice: number;
}

export function NewOrderWizard({
  customers,
  services,
}: {
  customers: CustomerOption[];
  services: ServiceOption[];
}) {
  const router = useRouter();
  const [step, setStep] = React.useState<1 | 2 | 3 | 4 | 5>(1);
  const [selectedCustomerId, setSelectedCustomerId] = React.useState(
    customers[0]?.id ?? ""
  );
  const [newCustomerName, setNewCustomerName] = React.useState("");
  const [newCustomerPhone, setNewCustomerPhone] = React.useState("");
  const [items, setItems] = React.useState<DraftItem[]>(() =>
    services[0]
      ? [
          {
            serviceId: services[0].id,
            itemName: services[0].name,
            quantity: 1,
            width: "",
            height: "",
            unitPrice: services[0].unitPrice,
          },
        ]
      : []
  );
  const [pickupRequired, setPickupRequired] = React.useState(true);
  const [pickupAddress, setPickupAddress] = React.useState("");
  const [deliveryRequired, setDeliveryRequired] = React.useState(true);
  const [deliveryAddress, setDeliveryAddress] = React.useState("");
  const [deliveryFee, setDeliveryFee] = React.useState("0");
  const [notes, setNotes] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [submitMessage, setSubmitMessage] = React.useState<string | null>(null);

  const subtotal = items.reduce(
    (sum, it) => sum + Math.round(it.quantity * it.unitPrice),
    0
  );
  const total = subtotal + (Number(deliveryFee) || 0);

  function addItem() {
    if (!services[0]) return;
    setItems((prev) => [
      ...prev,
      {
        serviceId: services[0].id,
        itemName: services[0].name,
        quantity: 1,
        width: "",
        height: "",
        unitPrice: services[0].unitPrice,
      },
    ]);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitMessage(null);
    const res = await createOrderAction({
      customerId: selectedCustomerId || undefined,
      newCustomerName: newCustomerName || undefined,
      newCustomerPhone: newCustomerPhone || undefined,
      items: items.map((it) => ({
        serviceId: it.serviceId,
        itemName: it.itemName,
        quantity: it.quantity,
        unitPrice: it.unitPrice,
      })),
      pickupAddress: pickupRequired ? pickupAddress : undefined,
      deliveryAddress: deliveryRequired ? deliveryAddress : undefined,
      deliveryFee: Number(deliveryFee) || 0,
      notes: notes || undefined,
    });
    setSubmitting(false);
    if (!res.ok) {
      setSubmitMessage(res.error ?? "Xatolik yuz berdi.");
      return;
    }
    router.push(`/dashboard/orders/${res.orderId}`);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard/orders"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#063D32] hover:text-[#24CFC8]"
        >
          <ArrowLeft className="h-4 w-4" />
          Buyurtmalarga qaytish
        </Link>
        <span className="rounded-full border border-[#DDEEE8] bg-white px-3 py-1 text-xs font-bold text-[#063D32]">
          Qadam {step} / 5
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5].map((s) => (
          <div
            key={s}
            className={`h-1.5 rounded-full ${
              s <= step ? "bg-[#38E0C4]" : "bg-[#DDEEE8]"
            }`}
          />
        ))}
      </div>

      <Card className="p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <h1 className="text-xl font-extrabold text-[#063D32]">
                1. Mijozni tanlang
              </h1>
              {customers.length > 0 ? (
                <Select
                  label="Mavjud mijozlar"
                  value={selectedCustomerId}
                  onChange={(e) => setSelectedCustomerId(e.target.value)}
                  options={customers.map((c) => ({
                    value: c.id,
                    label: `${c.fullName} (${c.phone})`,
                  }))}
                />
              ) : (
                <p className="text-xs text-[#5B6B65]">
                  Mavjud mijozlar topilmadi. Quyida yangi mijoz ma&apos;lumotlarini kiriting.
                </p>
              )}
              <div className="grid gap-4 sm:grid-cols-2 border-t border-[#F1FAF7] pt-4">
                <Input
                  label="Yangi mijoz ismi"
                  placeholder="Dilshod Karimov"
                  value={newCustomerName}
                  onChange={(e) => setNewCustomerName(e.target.value)}
                />
                <PhoneInput
                  label="Telefon raqami"
                  value={newCustomerPhone}
                  onChange={(e) => setNewCustomerPhone(e.target.value)}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h1 className="text-xl font-extrabold text-[#063D32]">
                  2. Xizmatlar
                </h1>
                {services.length > 0 && (
                  <Button type="button" size="sm" variant="outline" onClick={addItem}>
                    <Plus className="h-4 w-4" />
                    Xizmat qo&apos;shish
                  </Button>
                )}
              </div>
              {services.length === 0 ? (
                <p className="rounded-xl border border-dashed border-[#C2DFD5] bg-[#F8FFFD] p-4 text-sm text-[#5B6B65]">
                  Kompaniyangizda hali xizmatlar sozlanmagan. Avval Xizmatlar va narxlar
                  bo&apos;limida xizmat yarating.
                </p>
              ) : (
                <div className="space-y-3">
                  {items.map((it, idx) => (
                    <div
                      key={idx}
                      className="grid gap-3 rounded-2xl border border-[#DDEEE8] bg-[#F8FFFD] p-4 sm:grid-cols-4"
                    >
                      <Input
                        label="Xizmat"
                        value={it.itemName}
                        onChange={(e) => {
                          const val = e.target.value;
                          setItems((prev) =>
                            prev.map((x, i) => (i === idx ? { ...x, itemName: val } : x))
                          );
                        }}
                      />
                      <Input
                        label="Miqdor"
                        type="number"
                        min={1}
                        value={String(it.quantity)}
                        onChange={(e) => {
                          const q = Number(e.target.value) || 1;
                          setItems((prev) =>
                            prev.map((x, i) => (i === idx ? { ...x, quantity: q } : x))
                          );
                        }}
                      />
                      <Input
                        label="Narx (UZS)"
                        value={formatUzs(it.unitPrice)}
                        disabled
                      />
                      <div className="flex items-end">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            setItems((prev) => prev.filter((_, i) => i !== idx))
                          }
                        >
                          <Trash2 className="h-4 w-4 text-[#EF4444]" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h1 className="text-xl font-extrabold text-[#063D32]">
                3. Yetkazib berish
              </h1>
              <Checkbox
                label="Mijozdan olib ketish kerak"
                checked={pickupRequired}
                onChange={(e) => setPickupRequired(e.target.checked)}
              />
              {pickupRequired && (
                <Input
                  label="Olib ketish manzili"
                  value={pickupAddress}
                  onChange={(e) => setPickupAddress(e.target.value)}
                />
              )}
              <Checkbox
                label="Yetkazib berish kerak"
                checked={deliveryRequired}
                onChange={(e) => setDeliveryRequired(e.target.checked)}
              />
              {deliveryRequired && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Yetkazib berish manzili"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                  />
                  <Input
                    label="Yetkazish narxi (UZS)"
                    type="number"
                    min={0}
                    value={deliveryFee}
                    onChange={(e) => setDeliveryFee(e.target.value)}
                  />
                </div>
              )}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h1 className="text-xl font-extrabold text-[#063D32]">
                4. Hisob-kitob
              </h1>
              <div className="space-y-2 rounded-2xl border border-[#DDEEE8] bg-[#F8FFFD] p-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#5B6B65]">Xizmatlar summasi:</span>
                  <span className="font-bold">{formatUzs(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5B6B65]">Yetkazib berish:</span>
                  <span className="font-bold">{formatUzs(Number(deliveryFee) || 0)}</span>
                </div>
                <div className="border-t border-[#DDEEE8] pt-2 flex justify-between text-base font-extrabold text-[#063D32]">
                  <span>Jami summa:</span>
                  <span>{formatUzs(total)}</span>
                </div>
              </div>
              <Input
                label="Izoh (ixtiyoriy)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <h1 className="text-xl font-extrabold text-[#063D32]">
                5. Tasdiqlash
              </h1>
              <p className="text-sm text-[#5B6B65]">
                Buyurtma ma&apos;lumotlarini tekshirib tasdiqlang. Jami summa:{" "}
                <strong className="text-[#063D32]">{formatUzs(total)}</strong>
              </p>
              {submitMessage && (
                <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-3 text-xs font-medium text-[#92400E]">
                  {submitMessage}
                </div>
              )}
            </div>
          )}

          <div className="flex items-center justify-between border-t border-[#F1FAF7] pt-4">
            {step > 1 ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4 | 5)}
              >
                Orqaga
              </Button>
            ) : (
              <span />
            )}

            {step < 5 ? (
              <Button
                type="button"
                onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3 | 4 | 5)}
              >
                Keyingi qadam
              </Button>
            ) : (
              <Button type="submit" loading={submitting}>
                Buyurtmani yaratish
              </Button>
            )}
          </div>
        </form>
      </Card>
    </div>
  );
}
