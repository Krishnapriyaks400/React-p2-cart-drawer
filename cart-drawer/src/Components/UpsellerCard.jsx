import React from 'react'

export default function UpsellerCard({ pdt,fetchCart }) {
  const image = pdt.images?.[0]?.src
  const variant = pdt.variants?.[0]
  const price = variant ? `$${parseFloat(variant.price).toFixed(2)}` : null
  const compareAt = variant?.compare_at_price
    ? `$${parseFloat(variant.compare_at_price).toFixed(2)}`
    : null

  const addToCart = ()=>{
    console.log('id',variant.id)
    fetch('/cart/add.js',{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({'items': [{'id': variant.id,'quantity': 1}]})
    })
    .then(res => res.json())
    .then(data => {
        fetchCart()
    })
  }

  return (
    <li className="upsellCard">
      <div className="upsellImageWrap">
        {image && (
          <img className="upsellImage" src={image} alt={pdt.title} />
        )}
      </div>
      <div className="upsellBody">
        <p className="upsellTitle">{pdt.title}</p>
        <div className="upsellPriceRow">
          <span className="upsellPrice">{price}</span>
          {compareAt && (
            <span className="upsellCompare">{compareAt}</span>
          )}
        </div>
        <button className="upsellAddBtn" onClick={addToCart}>Add to cart</button>
      </div>
    </li>
  )
}
