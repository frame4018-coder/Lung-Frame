
'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import { useToast } from "@/hooks/use-toast";
import { addRestaurantAction } from "@/actions/add-restaurant-action";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  name: z.string().min(2, { message: "ชื่อต้องมีอย่างน้อย 2 ตัวอักษร" }),
  cuisine: z.string().min(2, { message: "ประเภทอาหารต้องมีอย่างน้อย 2 ตัวอักษร" }),
  deliveryTime: z.coerce.number().int().positive(),
  deliveryFee: z.coerce.number().min(0),
  imageUrl: z.string().min(1, { message: "ต้องระบุ ID รูปภาพ" }),
  imageHint: z.string().min(1, { message: "ต้องระบุคำใบ้รูปภาพ" }),
});

export function AddRestaurantDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      cuisine: "",
      deliveryTime: 25,
      deliveryFee: 40,
      imageUrl: "",
      imageHint: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
        await addRestaurantAction(values);
        toast({
            title: "เพิ่มร้านอาหารสำเร็จ",
            description: `ร้าน "${values.name}" ถูกเพิ่มเข้าสู่ระบบแล้ว`,
        })
        setIsOpen(false);
        form.reset();
        router.refresh();
    } catch (error) {
        toast({
            variant: "destructive",
            title: "เกิดข้อผิดพลาด",
            description: "ไม่สามารถเพิ่มร้านอาหารได้",
        })
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="w-full">เพิ่มร้านอาหารใหม่</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>เพิ่มร้านอาหารใหม่</DialogTitle>
          <DialogDescription>
            กรอกรายละเอียดเพื่อเพิ่มร้านอาหารใหม่เข้าสู่ระบบของคุณ
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ชื่อร้านอาหาร</FormLabel>
                  <FormControl>
                    <Input placeholder="เช่น บ้านไทย" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="cuisine"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ประเภทอาหาร</FormLabel>
                  <FormControl>
                    <Input placeholder="เช่น อาหารไทย" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <div className="grid grid-cols-2 gap-4">
                <FormField
                control={form.control}
                name="deliveryTime"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>เวลาจัดส่ง (นาที)</FormLabel>
                    <FormControl>
                        <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="deliveryFee"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>ค่าจัดส่ง</FormLabel>
                    <FormControl>
                        <Input type="number" step="1" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
             <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ID รูปภาพเพลซโฮลเดอร์</FormLabel>
                  <FormControl>
                    <Input placeholder="เช่น restaurant-5" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="imageHint"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>คำใบ้รูปภาพ AI</FormLabel>
                  <FormControl>
                    <Input placeholder="เช่น modern cafe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              บันทึกร้านอาหาร
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
