import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrease, increase, removeItem, clear } from '../store/cartSlice'
import { products } from '../data/products'
import { Link } from 'react-router-dom'

const findProduct = (id) => products.find(p => p.id === id)

export default function Cart(){
  const items = useSelector(s => s.cart.items)
  const dispatch = useDispatch()

  const pairs = Object.values(items).map(it => {
    const p = findProduct(it.id)
    return { ...p, qty: it.qty }
  })

  const totalQty = pairs.reduce((s, x) => s + x.qty, 0)
  const totalCost = pairs.reduce((s, x) => s + x.qty * x.price, 0)

  return (
    <main className="container" role="main">
      <h2>Your Cart</h2>
      <div className="cart-list">
        {pairs.length === 0 && <p className="muted">Your cart is empty.</p>}
        {pairs.map(p => (
          <article key={p.id} className="cart-item">
            <img src={p.img} alt={p.name} width="96" height="72" style={{objectFit:'cover', borderRadius:'.5rem'}}/>
            <div>
              <div className="title">{p.name}</div>
              <div className="muted">Unit: Rs. {p.price.toLocaleString()}</div>
              <div className="cart-controls" aria-label={`Quantity controls for ${p.name}`}>
                <button className="icon-btn" onClick={() => dispatch(decrease(p.id))} aria-label={`Decrease ${p.name}`}>-</button>
                <strong style={{minWidth: 24, textAlign:'center'}}>{p.qty}</strong>
                <button className="icon-btn" onClick={() => dispatch(increase(p.id))} aria-label={`Increase ${p.name}`}>+</button>
                <button className="icon-btn" onClick={() => dispatch(removeItem(p.id))} title="Remove">🗑️</button>
              </div>
            </div>
            <div style={{fontWeight:800}}>Rs. {(p.qty * p.price).toLocaleString()}</div>
          </article>
        ))}
      </div>

      <div className="totals">
        <div>Total items: {totalQty}</div>
        <div>Total cost: Rs. {totalCost.toLocaleString()}</div>
      </div>

      <div className="actions">
        <button className="btn secondary" onClick={() => alert('Checkout coming soon!')}>Checkout</button>
        <Link to="/products"><button className="btn">Continue Shopping</button></Link>
        {pairs.length > 0 && <button className="btn secondary" onClick={() => dispatch(clear())}>Clear Cart</button>}
      </div>
    </main>
  )
}
