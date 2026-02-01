'use client';

import Link from 'next/link';
import { Button } from './ui/button';
import { ShoppingCart, ChefHat, Shield, User, LogOut } from 'lucide-react';
import { useCart } from '@/context/cart-context';
import { useAuth } from '@/context/auth-context';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Header() {
  const { cart } = useCart();
  const { user, logout } = useAuth();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <ChefHat className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block">
            Lung-Frame
          </span>
        </Link>
        <nav className="flex-1">
          {/* Add nav links here if needed */}
        </nav>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" asChild>
            <Link href="/admin">
              <Shield className="mr-2 h-4 w-4" />
              แอดมิน
            </Link>
          </Button>
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost">
                  <User className="mr-2 h-4 w-4" />
                  {user.name}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>บัญชีของฉัน</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>โปรไฟล์</DropdownMenuItem>
                <DropdownMenuItem>คำสั่งซื้อของฉัน</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>ออกจากระบบ</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" asChild>
                <Link href="/login">เข้าสู่ระบบ</Link>
              </Button>
              <Button asChild>
                <Link href="/signup">สมัครสมาชิก</Link>
              </Button>
            </>
          )}
          <Button variant="outline" size="icon" asChild>
            <Link href="/cart" aria-label="ตะกร้าสินค้า">
              <div className="relative">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                   <Badge variant="destructive" className="absolute -top-2 -right-3 h-5 w-5 justify-center p-0">{totalItems}</Badge>
                )}
              </div>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
