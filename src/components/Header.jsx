import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { products } from '../data/products'

export default function Header(){
  const items = useSelector(s => s.cart.items)
  const totalQty = Object.values(items).reduce((sum, it) => sum + it.qty, 0)

  return (
    <header className="header">
      <div className="header-inner container">
        <Link to="/products" className="brand">Verdant Lane</Link>
        <nav className="nav">
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/cart" className="cart">
            🛒 <span className="badge" title="Items in cart">{totalQty}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
