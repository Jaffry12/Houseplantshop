import React from 'react'
import { products, categories } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Products(){
  return (
    <main className="container" role="main">
      <h2>Our Plants</h2>
      {categories.map(cat => {
        const items = products.filter(p => p.category === cat)
        if (!items.length) return null
        return (
          <section key={cat} aria-labelledby={`h-${cat}`} style={{marginBottom:'1.25rem'}}>
            <h3 id={`h-${cat}`}>{cat}</h3>
            <div className="grid">
              {items.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )
      })}
    </main>
  )
}
