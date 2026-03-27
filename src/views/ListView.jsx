//Nolan Makinen
//2026-03-26
//Assignment 3: Product Catalog SPA with Routing and Custom Hook

import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

export default function ListView({ products, deleteProduct }) {
  const [search, setSearch] = useState('') // state for search
  const [category, setCategory] = useState('') // state for category filtering
  const [sort, setSort] = useState('name') // state for sorting

  const filtered = products
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase())) // Filter by search
    .filter(p => category ? p.category === category : true) // Filter by category
    .sort((a, b) => { // Sort by name or price
      if (sort === 'name') return a.name.localeCompare(b.name)
      if (sort === 'price') return a.price - b.price
      return 0
    })

  const categories = [...new Set(products.map(p => p.category))]

  return (
    <div>
      <div className="d-flex gap-2 align-items-center mb-3">
        <input className="form-control" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)}/>
        <select className="form-select" value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map(c => (<option key={c} value={c}>{c}</option>))}
        </select>

        <select className="form-select" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="name">Sort by Name</option>
          <option value="price">Sort by Price</option>
        </select>
        <Link to="/new" className="btn btn-primary">Add Product</Link>
      </div>

      {filtered.length === 0 ? (
        <div className="alert alert-secondary">No products found.</div>
      ) : (
        <div className="row g-3">
          {filtered.map(product => (
            <div key={product.id} className="col-md-4">
              <ProductCard product={product} onDelete={deleteProduct}/>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}