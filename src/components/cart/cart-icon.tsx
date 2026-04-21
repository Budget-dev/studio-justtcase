'use client';

import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CartSheet from './cart-sheet';
import { useCart } from '@/context/cart-context';
import { Sheet, SheetTrigger } from '@/components/ui/sheet';

const CartIcon = () => {
  const { cartCount } = useCart();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <ShoppingCart className="h-6 w-6" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-bold">
              {cartCount}
            </span>
          )}
          <span className="sr-only">Open cart</span>
        </Button>
      </SheetTrigger>
      <CartSheet />
    </Sheet>
  );
};

export default CartIcon;
