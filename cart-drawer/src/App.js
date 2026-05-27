import { CartDrawer } from "./Components/CartDrawer";
import { useEffect, useState, useCallback } from "react";

function App() {
  const [open, setOpen] = useState(false);
  const [cart, setCart] = useState({});

  const fetchCart = useCallback(async () => {
    const res = await fetch("/cart.json");
    const data = await res.json();
    console.log(data);
    setCart(data);
  }, []);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  useEffect(() => {
    const handleAddToCart = () => {
      setTimeout(() => {
        fetchCart();
        setOpen(true);
      }, 500);
    };

    const attachListener = () => {
      const btn = document.querySelector(
        'button[name="add"], .product-form__buttons button[type="submit"]',
      );
      if (btn) {
        btn.addEventListener("click", handleAddToCart);
        return btn;
      }
      return null;
    };

    let btn = attachListener();
    let observer;

    if (!btn) {
      observer = new MutationObserver(() => {
        btn = attachListener();
        if (btn) observer.disconnect();
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      if (btn) btn.removeEventListener("click", handleAddToCart);
      if (observer) observer.disconnect();
    };
  }, [fetchCart]);

  return (
    <>
      <button onClick={() => setOpen(true)}>hello</button>
      {open && (
        <CartDrawer
          cartData={cart}
          onClose={() => setOpen(false)}
          fetchCart={fetchCart}
        />
      )}
    </>
  );
}

export default App;
