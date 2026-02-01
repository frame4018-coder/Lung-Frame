import { OrderReview } from "@/components/order-review";
import { getOrder } from "@/lib/data";
import { CheckCircle } from "lucide-react";
import { notFound } from "next/navigation";

type OrderPageProps = {
    params: {
        id: string;
    }
}

export default async function OrderPage({ params }: OrderPageProps) {
  const order = await getOrder(params.id);

  if (!order) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4"/>
            <h1 className="text-3xl md:text-4xl font-headline font-bold mb-2">
                ยืนยันการสั่งซื้อ!
            </h1>
            <p className="text-muted-foreground mb-8">
                ขอบคุณสำหรับการสั่งซื้อ! คำสั่งซื้อของคุณกำลังดำเนินการ
            </p>
        </div>
        <OrderReview orderId={params.id} />
    </div>
  );
}
