'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { getRestaurants, getOrders } from "@/lib/data";
import { DollarSign, ShoppingCart, Users, Utensils, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AddRestaurantDialog } from "@/components/add-restaurant-dialog";
import { Skeleton } from '@/components/ui/skeleton';
import type { Restaurant, Order } from '@/lib/types';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';

function AdminDashboard({ restaurants, orders }: { restaurants: Restaurant[], orders: Order[] }) {
    const totalRevenue = orders.reduce((acc, order) => order.status === 'จัดส่งแล้ว' ? acc + order.total : acc, 0);
    const totalOrders = orders.length;
    const totalRestaurants = restaurants.length;
    // Dummy data for customers
    const totalCustomers = 4;

    return (
        <div className="container mx-auto px-4 py-8 space-y-8">
            <h1 className="text-3xl md:text-4xl font-headline font-bold">
                แดชบอร์ดผู้ดูแลระบบ
            </h1>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            รายรับทั้งหมด
                        </CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">฿{totalRevenue.toFixed(2)}</div>
                        <p className="text-xs text-muted-foreground">
                            ข้อมูลล่าสุด
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">คำสั่งซื้อ</CardTitle>
                        <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+{totalOrders}</div>
                        <p className="text-xs text-muted-foreground">
                            ข้อมูลล่าสุด
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            ร้านอาหาร
                        </CardTitle>
                        <Utensils className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalRestaurants}</div>
                        <p className="text-xs text-muted-foreground">
                            ร้านอาหารในระบบ
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">ลูกค้าทั้งหมด</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalCustomers}</div>
                        <p className="text-xs text-muted-foreground">
                            (ข้อมูลตัวอย่าง)
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7">
                <Card className="lg:col-span-4">
                    <CardHeader>
                        <CardTitle>รายการสั่งซื้อล่าสุด</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>ลูกค้า</TableHead>
                                    <TableHead>ร้านอาหาร</TableHead>
                                    <TableHead>สถานะ</TableHead>
                                    <TableHead className="text-right">จำนวน</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {orders.slice(0, 5).map((order) => (
                                    <TableRow key={order.id}>
                                        <TableCell>
                                            <div className="font-medium">{order.customerName}</div>
                                        </TableCell>
                                        <TableCell>{order.restaurantName}</TableCell>
                                        <TableCell>
                                            <Badge
                                                variant={
                                                    order.status === 'จัดส่งแล้ว'
                                                        ? 'default'
                                                        : order.status === 'ยกเลิก'
                                                            ? 'destructive'
                                                            : 'secondary'
                                                }
                                            >
                                                {order.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            ฿{order.total.toFixed(2)}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card className="lg:col-span-3">
                    <CardHeader>
                        <CardTitle>ร้านอาหาร</CardTitle>
                        <CardDescription>
                            คุณมี {restaurants.length} ร้านอาหาร.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {restaurants.map((restaurant) => (
                            <div key={restaurant.id} className="flex items-center">
                                <div className="flex-grow">
                                    <p className="font-medium">{restaurant.name}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {restaurant.cuisine}
                                    </p>
                                </div>
                                <Button asChild variant="outline" size="sm">
                                    <Link href={`/restaurants/${restaurant.id}/edit`}>แก้ไขเมนู</Link>
                                </Button>
                            </div>
                        ))}
                        <AddRestaurantDialog />
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

function LoadingSkeleton() {
    return (
        <div className="container mx-auto px-4 py-8 space-y-8">
            <Skeleton className="h-10 w-1/3" />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card><CardHeader><Skeleton className="h-5 w-2/3" /></CardHeader><CardContent><Skeleton className="h-8 w-1/2" /></CardContent></Card>
                <Card><CardHeader><Skeleton className="h-5 w-2/3" /></CardHeader><CardContent><Skeleton className="h-8 w-1/2" /></CardContent></Card>
                <Card><CardHeader><Skeleton className="h-5 w-2/3" /></CardHeader><CardContent><Skeleton className="h-8 w-1/2" /></CardContent></Card>
                <Card><CardHeader><Skeleton className="h-5 w-2/3" /></CardHeader><CardContent><Skeleton className="h-8 w-1/2" /></CardContent></Card>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7">
                <Card className="lg:col-span-4"><CardHeader><Skeleton className="h-6 w-1/2" /></CardHeader><CardContent><Skeleton className="h-48 w-full" /></CardContent></Card>
                <Card className="lg:col-span-3"><CardHeader><Skeleton className="h-6 w-1/2" /><Skeleton className="h-4 w-2/3" /></CardHeader><CardContent><Skeleton className="h-40 w-full" /></CardContent></Card>
            </div>
        </div>
    )
}

function NotAdmin() {
    const router = useRouter();
    return (
        <div className="container mx-auto flex h-[calc(100vh-8rem)] items-center justify-center px-4 py-8">
            <Card className="w-full max-w-sm">
                <CardHeader className="items-center text-center">
                    <ShieldAlert className="h-12 w-12 text-destructive"/>
                    <CardTitle>จำกัดการเข้าถึง</CardTitle>
                    <CardDescription>
                        คุณต้องเป็นผู้ดูแลระบบเพื่อเข้าถึงหน้านี้
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button onClick={() => router.push('/login')} className="w-full">
                        เข้าสู่ระบบในฐานะผู้ดูแล
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}

export default function AdminPage() {
    const { user } = useAuth();
    const [isLoading, setIsLoading] = useState(true);
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [error, setError] = useState('');

    // Mock admin check: user email must end with '@admin.com'
    const isAdmin = user && user.email.endsWith('@admin.com');

    useEffect(() => {
        if (isAdmin) {
            const fetchData = async () => {
                setIsLoading(true);
                try {
                    const [restaurantsData, ordersData] = await Promise.all([
                        getRestaurants(),
                        getOrders(),
                    ]);
                    setRestaurants(restaurantsData);
                    setOrders(ordersData);
                } catch (err) {
                    console.error("Failed to fetch admin data", err);
                    setError("ไม่สามารถโหลดข้อมูลได้");
                } finally {
                    setIsLoading(false);
                }
            };
            fetchData();
        } else {
            setIsLoading(false);
        }
    }, [isAdmin]);

    if (isLoading) {
        return <LoadingSkeleton />;
    }

    if (!isAdmin) {
        return <NotAdmin />;
    }

    if (error) {
        return <div className="text-center text-destructive">{error}</div>
    }

    return <AdminDashboard restaurants={restaurants} orders={orders} />;
}
