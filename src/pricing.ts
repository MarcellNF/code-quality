import type { CustomerType, Item } from "./types";
import { COUPON_VALUES } from "./coupon";

const DISCOUNT_RATES: Record<CustomerType, number> = {
  regular: 0,
  member: 0.05,
  vip: 0.15
}

const FREE_SHIPPING: number = 50;
const SHIPPING_COST: number = 4.99;

function calcSubTotal(items: Item[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function applyCoupon(amount: number, couponCode: string): number {
  const couponValue = COUPON_VALUES.get(couponCode) ?? 0
  return Math.max(0, amount - couponValue);
}

export function calcTotal(items: Item[], customerType: CustomerType, couponCode: string): number {
  const discounted = calcSubTotal(items) * (1 - DISCOUNT_RATES[customerType]);
  const total = applyCoupon(discounted, couponCode);
  const shipping = total < FREE_SHIPPING ? SHIPPING_COST : 0;
  return total + shipping;
}
