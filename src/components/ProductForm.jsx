//Nolan Makinen
//2026-03-26
//Assignment 3: Product Catalog SPA with Routing and Custom Hook

import React, { useState } from 'react'

export default function ProductForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({ //filled with values or default (blank)
    name: initial?.name || '',
    price: initial?.price || '',
    stock: initial?.stock || '',
    category: initial?.category || '',
    description: initial?.description || '',
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const validate = () => { //input validation
    const newErrors = {}
    if (!form.name.trim()) {newErrors.name = 'Name is required'}
    if (form.price === '' || isNaN(form.price) || Number(form.price) < 0) {newErrors.price = 'Price must be a number ≥ 0'}
    if (form.stock === '' || !Number.isInteger(Number(form.stock)) || Number(form.stock) < 0 ) {newErrors.stock = 'Stock must be an integer ≥ 0'}
    if (!form.category) {newErrors.category = 'Category is required'}
    return newErrors
  }

  function handleSubmit(e) {
    e.preventDefault()

    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return
    onSave(form)
  }

  return (
    <form className="row g-3" onSubmit={handleSubmit} noValidate>
      <div className="col-md-6">
        <label className="form-label">Name</label>
        <input className={`form-control ${errors.name ? 'is-invalid' : ''}`} name="name" value={form.name} onChange={handleChange}/>
        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
      </div>
      <div className="col-md-3">
        <label className="form-label">Price</label>
        <input className={`form-control ${errors.price ? 'is-invalid' : ''}`} name="price" value={form.price} onChange={handleChange}/>
        <div className="form-text">Format: 12.34</div>
        {errors.price && <div className="invalid-feedback">{errors.price}</div>}
      </div>
      <div className="col-md-3">
        <label className="form-label">Stock</label>
        <input className={`form-control ${errors.stock ? 'is-invalid' : ''}`} name="stock" value={form.stock} onChange={handleChange}/>
        {errors.stock && <div className="invalid-feedback">{errors.stock}</div>}
      </div>
      <div className="col-md-6">
        <label className="form-label">Category</label>
        <select className={`form-select ${errors.category ? 'is-invalid' : ''}`} name="category" value={form.category} onChange={handleChange}>
          <option value="">Choose…</option>
          <option value="Gadgets">Gadgets</option>
          <option value="Accessories">Accessories</option>
          <option value="Other">Other</option>
        </select>{errors.category && ( <div className="invalid-feedback">{errors.category}</div>)}
      </div>
      <div className="col-12">
        <label className="form-label">Description</label>
        <textarea className="form-control" rows="3" name="description" value={form.description} onChange={handleChange}></textarea>
      </div>
      <div className="col-12 d-flex gap-2">
        <button className="btn btn-primary" type="submit">Save</button>
        <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}