
import { useState } from 'react'

const fmt = (cents) => `$${(cents / 100).toFixed(2)}`

export default function ProductCard({ item, fetchCart }) {
    const [quant, setQuant] = useState(item.quantity)

    const updateShopifyCart = async (newQty) => {
        await fetch('/cart/change.js', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: item.key, quantity: newQty }),
        })
        fetchCart()
    }

    const updateQuantity = (action) => {
        if (action === 'minus') {
            const newQty = quant - 1
            setQuant(newQty)
            updateShopifyCart(newQty)
        } else if (action === 'plus') {
            const newQty = quant + 1
            setQuant(newQty)
            updateShopifyCart(newQty)
        }
    }

    const deleteItem = () => {
        updateShopifyCart(0)
    }

    return (
        <div className="item">
            <img src={item.image} alt={item.title} className="itemImage" />
            <div className="itemDetails">
                <p className="itemTitle">{item.title}</p>
                <p className="itemPrice">{fmt(item.final_line_price)}</p>
                <div className="itemActions">
                    <div className="qtyControls">
                        <button className="qtyBtn" onClick={() => updateQuantity('minus')} disabled={quant <= 1}>
                            −
                        </button>
                        <input
                            className="qtyInput"
                            type="number"
                            value={quant}
                            onChange={(e) => {
                                const newQty = Number(e.target.value)
                                if (newQty >= 1 && newQty <= 100) {
                                    setQuant(newQty)
                                    updateShopifyCart(newQty)
                                }
                            }}
                        />
                        <button className="qtyBtn" onClick={() => updateQuantity('plus')} disabled={quant >= 100}>+</button>
                    </div>
                    <button className="deleteBtn" onClick={deleteItem}>delete</button>
                </div>
            </div>
        </div>
    )
}
