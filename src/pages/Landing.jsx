import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing(){
  return (
    <section className="landing">
      <div className="hero">
        <h1>Verdant Lane Plants</h1>
        <p>
          We are a boutique houseplant company bringing lush, air‑purifying greenery
          to modern homes. From low‑maintenance desk companions to bold statement
          pieces, our curated selection is grown with care and shipped with love.
        </p>
        <Link to="/products">
          <button className="btn">Get Started →</button>
        </Link>
      </div>
    </section>
  )
}
