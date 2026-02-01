import { CartView } from "@/components/cart-view";

export default function CartPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl md:text-4xl font-headline font-bold mb-8">
        ตะกร้าสินค้า
      </h1>
      <CartView />
    </div>
  );
}
