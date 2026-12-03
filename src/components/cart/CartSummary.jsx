import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import {
  DEFAULT_STORE_SETTINGS,
  calculateShipping,
} from "../../hooks/useStoreSettings";

function CartSummary({ subtotal, cartCount, settings = DEFAULT_STORE_SETTINGS }) {
  const currency = settings.currencySymbol || "₹";
  const shipping = calculateShipping(subtotal, settings);
  const total = subtotal + shipping;

  return (
    <aside className="cart-summary">
      <h2>Order Summary</h2>

      <div className="summary-row">
        <span>Items ({cartCount})</span>
        <strong>
          {currency}
          {subtotal.toLocaleString("en-IN")}
        </strong>
      </div>

      <div className="summary-row">
        <span>Shipping</span>
        <strong>
          {shipping === 0
            ? "Free"
            : `${currency}${shipping.toLocaleString("en-IN")}`}
        </strong>
      </div>

      <div className="summary-total">
        <span>Estimated Total</span>
        <strong>
          {currency}
          {total.toLocaleString("en-IN")}
        </strong>
      </div>

      <Link to="/checkout" className="btn-primary checkout-button">
        Proceed to Checkout
        <ArrowRight size={16} />
      </Link>
    </aside>
  );
}

export default CartSummary;