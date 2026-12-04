import type { OrderStatus, PaymentStatus } from "@/features/orders/types";

export const orderStatusLabels: Record<"uz" | "ru", Record<OrderStatus, string>> = {
  uz: {
    new: "Yangi",
    confirmed: "Tasdiqlangan",
    pickup_scheduled: "Olib ketish belgilangan",
    picked_up: "Olib ketildi",
    received: "Sexga qabul qilindi",
    cleaning: "Tozalash jarayonida",
    quality_check: "Sifat nazorati",
    ready: "Tayyor",
    out_for_delivery: "Yetkazib berishda",
    delivered: "Yakunlangan",
    cancelled: "Bekor qilingan",
  },
  ru: {
    new: "Новый",
    confirmed: "Подтвержден",
    pickup_scheduled: "Запланирован забор",
    picked_up: "Забран",
    received: "Принят в цех",
    cleaning: "В чистке",
    quality_check: "Контроль качества",
    ready: "Готов",
    out_for_delivery: "В доставке",
    delivered: "Доставлен",
    cancelled: "Отменен",
  },
};

export const paymentStatusLabels: Record<"uz" | "ru", Record<PaymentStatus, string>> = {
  uz: {
    unpaid: "To'lanmagan",
    partial: "Qisman to'langan",
    paid: "To'langan",
    refunded: "Qaytarilgan",
  },
  ru: {
    unpaid: "Не оплачен",
    partial: "Частично оплачен",
    paid: "Оплачен",
    refunded: "Возвращен",
  },
};
