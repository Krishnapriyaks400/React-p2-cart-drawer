
import { useEffect } from 'react'
import './CartDrawer.css'
import ProductCard from './ProductCard'
import Upseller from './Upseller'

const fmt = (cents) => `$${(cents / 100).toFixed(2)}`

export function CartDrawer({ cartData, onClose, fetchCart }) {


  return (
    <>
      <div className="customOverlay" onClick={onClose} />
      <div className="customDrawer">
        <div className="customHeader">
          <h2>
            Your Cart
            <span className="customHeaderBadge">{cartData.item_count}</span>
          </h2>
          <button className="customCloseBtn" onClick={onClose} aria-label="Close cart">
            ✕
          </button>
        </div>

        <div className="customItemList">
          {cartData.items && cartData.items.length > 0 ? (
            cartData.items.map((item) => (
              <ProductCard key={item.key} item={item} fetchCart={fetchCart} />
            ))
          ) : (
            <p className="customEmptyMsg">Your cart is empty.</p>
          )}
        </div>
        {cartData.items && cartData.items.length > 0 && 
            <div className='upseller'>
                <Upseller fetchCart={fetchCart}/>
            </div>
        }

        {cartData.total_price > 0 && (
          <div className="customFooter">
            <div className="customSubtotal">
              <span>Subtotal</span>
              <span>{fmt(cartData.total_price)}</span>
            </div>
            <button className="customCheckoutBtn">Checkout</button>
          </div>
        )}
      </div>
    </>
  )
}
