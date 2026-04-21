'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/cart-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SheetContent, SheetHeader, SheetTitle, SheetFooter, SheetClose } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { Trash2 } from 'lucide-react';

const CartSheet = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();

  return (
    <SheetContent className="flex flex-col">
      <SheetHeader>
        <SheetTitle className="font-headline text-2xl">Shopping Cart ({cartCount})</SheetTitle>
      </SheetHeader>
      {cartItems.length > 0 ? (
        <>
          <ScrollArea className="flex-grow my-4 pr-6 -mr-6">
            <div className="flex flex-col gap-4">
              {cartItems.map(item => (
                <div key={item.product.id} className="flex items-start gap-4">
                  <div className="relative h-20 w-20 rounded-md overflow-hidden">
                    <Image
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <Link href={`/products/${item.product.id}`} className="font-semibold hover:text-accent">
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-muted-foreground">${item.product.price.toFixed(2)}</p>
                    <div className="flex items-center gap-2 mt-2">
                       <Input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value, 10))}
                          className="h-8 w-16"
                        />
                      <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.product.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                  <p className="font-semibold">${(item.product.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </ScrollArea>
          <SheetFooter className="mt-auto">
            <div className="w-full space-y-4">
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                </div>
                <p className="text-xs text-muted-foreground">Shipping and taxes calculated at checkout.</p>
                <SheetClose asChild>
                    <Button asChild className="w-full font-bold" size="lg">
                        <Link href="/checkout">Proceed to Checkout</Link>
                    </Button>
                </SheetClose>
            </div>
          </SheetFooter>
        </>
      ) : (
        <div className="flex-grow flex flex-col items-center justify-center text-center">
            <p className="text-lg text-muted-foreground">Your cart is empty.</p>
            <SheetClose asChild>
                <Button asChild variant="link" className="mt-2">
                    <Link href="/products">Start Shopping</Link>
                </Button>
            </SheetClose>
        </div>
      )}
    </SheetContent>
  );
};

export default CartSheet;
