//Nolan Makinen
//2026-03-26
//Assignment 3: Product Catalog SPA with Routing and Custom Hook

import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function ProductCard({ product, onDelete }) {
  const navigate = useNavigate()

  return (
    <div className="card h-100">
      <div className="card-body">
        <h5 className="card-title">{product.name}</h5>
        <p className="mb-1"><strong>Price:</strong> ${product.price.toFixed(2)}</p>
        <p className="mb-1"><strong>Stock:</strong> {product.stock}</p>
        <p className="mb-1"><strong>Category:</strong> {product.category}</p>
        {product.description && (<p className="text-muted small mt-2">{product.description}</p>)}
      </div>
      <div className="card-footer d-flex justify-content-end gap-2">
        <button className="btn btn-sm btn-outline-secondary" onClick={() => navigate(`/products/${product.id}`)}>View</button>
        <button className="btn btn-sm btn-primary" onClick={() => navigate(`/edit/${product.id}`)}>Edit</button>
        <button className="btn btn-sm btn-danger" onClick={() => onDelete(product.id)}>Delete</button>
      </div>
    </div>
  )
}