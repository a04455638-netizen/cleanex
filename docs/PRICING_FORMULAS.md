# CLEANIX Pricing Formulas

1. **Square Meter (`sqm`)**: `billable = max(width * length * quantity, minBillableQuantity)`, `base = round(billable * unitPrice)`
2. **Linear Meter (`linear_m`)**: `billable = max(length * quantity, minBillableQuantity)`
3. **Kilogram (`kg`)**: `billable = max(weightKg, minBillableQuantity)`
4. **Item (`item`)**: `billable = max(quantity, minBillableQuantity)`
5. **Hour (`hour`)**: `billable = max(durationHours, minBillableQuantity)`
6. **Fixed (`fixed`)**: `billable = 1`, `base = unitPrice`
7. **Order Total**: `max(0, baseSubtotal + modifiersTotal - discountAmount) + pickupFee + deliveryFee + minOrderAdjustment`
