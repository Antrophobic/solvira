import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Leaf, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useCartStore } from "../store/cart";

function formatPrice(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    totalPrice,
    clearCart,
  } = useCartStore();

  const total = totalPrice();

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent
        side="right"
        className="w-full sm:w-[420px] flex flex-col p-0 bg-card"
        data-ocid="cart.drawer"
      >
        <SheetHeader className="px-6 py-5 border-b border-border">
          <SheetTitle className="font-display text-xl flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-primary" />
            Your Cart
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div
            className="flex-1 flex flex-col items-center justify-center gap-4 px-6 py-12 text-center"
            data-ocid="cart.empty_state"
          >
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
              <Leaf className="h-10 w-10 text-muted-foreground" />
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-foreground">
                Your cart is empty
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Add some eco-friendly products to get started.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={closeCart}
              className="mt-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
              data-ocid="cart.continue_shopping_button"
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 px-6 py-4">
              <div className="flex flex-col gap-4">
                {items.map((item, index) => (
                  <div
                    key={item.product.id}
                    className="flex gap-3 items-start p-3 rounded-lg bg-muted/30 border border-border"
                    data-ocid={`cart.item.${index + 1}`}
                  >
                    <div className="w-12 h-12 rounded-md bg-muted flex items-center justify-center text-2xl flex-shrink-0">
                      {item.product.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-foreground truncate">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatPrice(item.product.price)} each
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          data-ocid={`cart.decrease_qty.${index + 1}`}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="text-sm font-medium w-6 text-center">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          data-ocid={`cart.increase_qty.${index + 1}`}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <p className="font-semibold text-sm text-foreground">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-destructive hover:bg-destructive/10"
                        onClick={() => removeItem(item.product.id)}
                        aria-label={`Remove ${item.product.name}`}
                        data-ocid={`cart.remove_button.${index + 1}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="px-6 py-5 border-t border-border space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>
                    {items.reduce((s, i) => s + i.quantity, 0)} item(s)
                  </span>
                  <span>{formatPrice(total)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-display font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary">{formatPrice(total)}</span>
                </div>
              </div>
              <Button
                className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold transition-smooth"
                size="lg"
                data-ocid="cart.checkout_button"
                onClick={() => {
                  toast.success(
                    "Order placed! Thank you for supporting sustainable products.",
                    {
                      duration: 5000,
                      description: `Your order of ${items.reduce((s, i) => s + i.quantity, 0)} item(s) totalling ${formatPrice(total)} has been received.`,
                    },
                  );
                  clearCart();
                  closeCart();
                }}
              >
                Checkout — {formatPrice(total)}
              </Button>
              <Button
                variant="ghost"
                className="w-full text-muted-foreground hover:text-destructive text-sm"
                onClick={clearCart}
                data-ocid="cart.clear_button"
              >
                Clear cart
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
