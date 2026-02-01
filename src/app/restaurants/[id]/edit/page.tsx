
'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { addMenuItemAction } from "@/actions/add-menu-item-action"
import { getRestaurantAction } from "@/actions/get-restaurant-action"
import { useEffect, useState } from "react"
import { MenuItem, Restaurant } from "@/lib/types"
import { notFound, useRouter } from "next/navigation"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const formSchema = z.object({
  name: z.string().min(2, { message: "ชื่อต้องมีอย่างน้อย 2 ตัวอักษร" }),
  description: z.string().min(10, { message: "คำอธิบายสั้นเกินไป" }),
  price: z.coerce.number().min(0, { message: "ราคาต้องเป็นบวก" }),
  imageUrl: z.string().min(1, { message: "ต้องระบุ ID รูปภาพ" }),
  imageHint: z.string().min(1, { message: "ต้องระบุคำใบ้รูปภาพ" }),
})

export default function EditRestaurantPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { toast } = useToast();
  const [restaurant, setRestaurant] = useState<Restaurant | null | undefined>(undefined);

  useEffect(() => {
    async function fetchRestaurant() {
      const fetchedRestaurant = await getRestaurantAction(params.id);
      setRestaurant(fetchedRestaurant);
    }
    fetchRestaurant();
  }, [params.id])

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      imageUrl: "",
      imageHint: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
        await addMenuItemAction(params.id, values);
        toast({
            title: "เพิ่มเมนูสำเร็จ",
            description: `เมนู "${values.name}" ถูกเพิ่มแล้ว`,
        });
        form.reset();
        // re-fetch restaurant data
        const fetchedRestaurant = await getRestaurantAction(params.id);
        setRestaurant(fetchedRestaurant);
    } catch(e) {
        toast({
            variant: "destructive",
            title: "เกิดข้อผิดพลาด",
            description: "ไม่สามารถเพิ่มเมนูได้",
        });
    }
  }
  
  if (restaurant === undefined) {
      return (
          <div className="container mx-auto px-4 py-8">
              <Skeleton className="h-8 w-64 mb-4" />
              <Skeleton className="h-4 w-96 mb-8" />
              <Card>
                  <CardHeader>
                      <Skeleton className="h-6 w-48" />
                      <Skeleton className="h-4 w-64" />
                  </CardHeader>
                  <CardContent>
                      <Skeleton className="h-40 w-full" />
                  </CardContent>
              </Card>
          </div>
      )
  }

  if (restaurant === null) {
      notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-headline font-bold">
          จัดการเมนูสำหรับ {restaurant.name}
        </h1>
        <p className="text-muted-foreground mt-2">เพิ่มและแก้ไขรายการเมนูของคุณที่นี่</p>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>เมนูปัจจุบัน</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ชื่อ</TableHead>
                                <TableHead>ราคา</TableHead>
                                <TableHead>คำอธิบาย</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {restaurant.menu.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.name}</TableCell>
                                    <TableCell>฿{item.price.toFixed(2)}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground truncate max-w-xs">{item.description}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>

        <div>
            <Card>
            <CardHeader>
                <CardTitle>เพิ่มเมนูใหม่</CardTitle>
                <CardDescription>กรอกรายละเอียดเพื่อเพิ่มรายการอาหารใหม่</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>ชื่อเมนู</FormLabel>
                        <FormControl>
                            <Input placeholder="เช่น ข้าวผัด" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>คำอธิบาย</FormLabel>
                        <FormControl>
                            <Textarea placeholder="ส่วนผสมหรือคำอธิบายสั้นๆ" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>ราคา</FormLabel>
                        <FormControl>
                            <Input type="number" step="1" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="imageUrl"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>ID รูปภาพเพลซโฮลเดอร์</FormLabel>
                        <FormControl>
                            <Input placeholder="เช่น menu-item-9" {...field} />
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
                            <Input placeholder="เช่น fried rice" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <Button type="submit">เพิ่มเมนู</Button>
                </form>
                </Form>
            </CardContent>
            </Card>
        </div>
      </div>
    </div>
  )
}
