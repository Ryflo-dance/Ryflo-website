import { redirect } from "next/navigation";

/**
 * Orders are taken by email for now, so checkout sends people back to their cart.
 * To bring online payment back, render <CheckoutView /> from "@/components/shop/CheckoutView" here
 * and link to /checkout from CartView.
 */
export default function CheckoutPage() {
  redirect("/cart");
}
