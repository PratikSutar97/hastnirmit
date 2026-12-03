import { Link } from "react-router-dom";
import { ShoppingBag, Truck } from "lucide-react";

import { useCart } from "../hooks/useCart";
import { useStoreSettings } from "../hooks/useStoreSettings";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";

function Cart() {
  const { cartItems, subtotal, cartCount } = useCart();
  const { settings } = useStoreSettings();

  const currency = settings.currencySymbol || "₹";
  const freeAbove = Number(settings.freeShippingAbove) || 0;
  const remainingForFreeShipping =
    freeAbove > 0 && subtotal > 0 && subtotal < freeAbove
      ? freeAbove - subtotal
      : 0;

  if (cartItems.length === 0) {
    return (
      <main className="cart-page">

        <div className="empty-cart">

          <ShoppingBag size={55} />

          <h1>Your Cart is Empty</h1>

          <p>
            Discover handmade creations
            and add something special to your cart.
          </p>

          <Link to="/shop" className="btn-primary">
            Explore Collection
          </Link>

        </div>

      </main>
    );
  }

  return (
    <main className="cart-page">

      <div className="cart-container">

        <h1>Your Shopping Cart</h1>

        <p className="cart-subtitle">
          {cartCount} {cartCount === 1 ? "item" : "items"} selected for your order
        </p>

        {freeAbove > 0 && (
          <div className="info-notice-banner">
            <Truck size={16} style={{ verticalAlign: "middle", marginRight: "8px" }} />
            {remainingForFreeShipping > 0 ? (
              <>
                Add{" "}
                <strong>
                  {currency}
                  {remainingForFreeShipping.toLocaleString("en-IN")}
                </strong>{" "}
                more to unlock <strong>Free Shipping</strong>!
              </>
            ) : (
              <>You have unlocked <strong>Free Shipping</strong> on this order!</>
            )}
          </div>
        )}

        <div className="cart-layout">

          <div className="cart-items-list">

            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
              />
            ))}

            <Link to="/shop" className="continue-shopping">
              ← Continue Shopping
            </Link>

          </div>

          <CartSummary
            subtotal={subtotal}
            cartCount={cartCount}
            settings={settings}
          />

        </div>

      </div>

    </main>
  );
}

export default Cart;