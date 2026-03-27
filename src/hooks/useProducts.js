//Nolan Makinen
//2026-03-26
//Assignment 3: Product Catalog SPA with Routing and Custom Hook

import { useEffect, useState } from 'react'

const STORAGE_KEY = 'a3_products'

/**
 * Custom hook contract (student to implement):
 * Returns: { products, addProduct, updateProduct, deleteProduct, resetStorage }
 * - Initialize products from localStorage on mount
 * - Persist products on change (useEffect)
 * - Wrap JSON ops with try/catch
 */
export default function useProducts() {
  const [products, setProducts] = useState([])

  //load from localStorage once on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setProducts(JSON.parse(stored))
      }
    } catch (err) {
      console.error('Error loading products:', err)
      setProducts([])
    }
  }, [])

  //persist to localStorage whenever products change
   useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
    } catch (err) {
      console.error('Error saving products:', err)
    }
  }, [products])

  //implement addProduct(data)
    const addProduct = (data) => {
    const newProduct = {id: crypto.randomUUID(), ...data, price: Number(data.price), stock: Number(data.stock),}
    setProducts(prev => [...prev, newProduct])
  }

  //implement updateProduct(id, patch)
    const updateProduct = (id, patch) => {
    setProducts(prev =>
      prev.map(p => p.id === id ? {...p, ...patch, price: Number(patch.price), stock: Number(patch.stock),} : p)
    )
  }

  //implement deleteProduct(id)
    const deleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  //implement resetStorage()
    const resetStorage = () => {
    try {
      localStorage.removeItem(STORAGE_KEY)
      setProducts([])
    } catch (err) {
      console.error('Error resetting storage:', err)
    }
  }
  return { products, addProduct, updateProduct, deleteProduct, resetStorage }
}
