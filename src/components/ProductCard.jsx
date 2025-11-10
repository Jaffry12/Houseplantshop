import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addItem } from '../store/cartSlice'

export default function ProductCard({ product }){
  const dispatch = useDispatch()
  const items = useSelector(s => s.cart.items)
  const inCart = Boolean(items[product.id])

  return (
    <div className="card">
      <img className="thumb" src={product.img} alt={product.name} />
      <div className="card-body">
        <div className="title">{product.name}</div>
        <div className="row">
          <span className="muted">{product.category}</span>
          <span className="price">Rs. {product.price.toLocaleString()}</span>
        </div>
        <button
          className="btn"
          disabled={inCart}
          onClick={() => dispatch(addItem(product.id))}
          aria-disabled={inCart}
          aria-label={`Add ${product.name} to cart`}
        >
          {inCart ? 'Added' : 'Add to Cart'}
        </button>
      </div>
    </div>
  )
}
