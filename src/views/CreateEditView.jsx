//Nolan Makinen
//2026-03-26
//Assignment 3: Product Catalog SPA with Routing and Custom Hook

import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ProductForm from '../components/ProductForm'

export default function CreateEditView({ products, addProduct, updateProduct }) {
  const { id } = useParams()
  const navigate = useNavigate()

  const existingProduct = id ? products.find(p => p.id === id) : null

  if (id && !existingProduct) { //if product not found
    return (
      <div className="alert alert-warning">Product not found.</div>
    )
  }

  const handleSave = (formData) => {
    if (id) {
      updateProduct(id, formData) // update product
    } else {
      addProduct(formData) //add new product
    }
    navigate('/') //redirect back
  }

  return (
    <div>
      <h2 className="h5 mb-3">{id ? 'Edit Product' : 'Add Product'}</h2>
      <ProductForm initial={existingProduct} onSave={handleSave} onCancel={() => navigate(-1)}/>
    </div>
  )
}