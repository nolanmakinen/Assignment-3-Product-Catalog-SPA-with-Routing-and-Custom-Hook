//Nolan Makinen
//2026-03-26
//Assignment 3: Product Catalog SPA with Routing and Custom Hook

import React from 'react'
import { Link, useParams } from 'react-router-dom'

export default function DetailView({ products }) {
  const { id } = useParams()

  const product = products.find(p => p.id === id) //find product that matches id

  if (!product) { //if product doesn't exist
    return (
      <div>
        <Link className="btn btn-sm btn-outline-secondary mb-3" to="/">Back to products</Link>
        <div className="alert alert-warning">Product not found.</div>
      </div>
    )
  }

  return ( //if product does exist
    <div>
      <div className="mb-3 d-flex gap-2">
        <Link className="btn btn-sm btn-outline-secondary" to="/">Back</Link>
        <Link className="btn btn-sm btn-primary" to={`/edit/${product.id}`}>Edit</Link>
      </div>

      <div className="card">
        <div className="card-body">
          <h2>{product.name}</h2>
          <p><strong>Price:</strong> ${product.price.toFixed(2)}</p>
          <p><strong>Stock:</strong> {product.stock}</p>
          <p><strong>Category:</strong> {product.category}</p>
          {product.description && (
            <p><strong>Description:</strong> {product.description}</p>
          )}
        </div>
      </div>
    </div>
  )
}