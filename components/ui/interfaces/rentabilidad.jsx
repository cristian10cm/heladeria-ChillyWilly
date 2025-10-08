'use client'

import { useState, useEffect } from 'react'
import { supabase } from  "../../../src/lib/client"
import { Card, CardTitle, CardDescription } from '../card'
import { Input } from '../input'

export default function RentabilidadProductos() {
  const [products, setProductos] = useState([])
  const [filtered, setFiltered] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    const getRentabilidad = async () => {
      const { data, error } = await supabase.from('v_rentabilidad_producto').select('*')
      if (error) {
        console.error('Ocurrió un error:', error)
      } else {
        setProductos(data)
        setFiltered(data)
      }
    }
    getRentabilidad()
  }, [])

  useEffect(() => {
    const result = products.filter(
      (item) =>
        item.nombre.toLowerCase().includes(search.toLowerCase()) ||
        item.producto_id.toString().includes(search)
    )
    setFiltered(result)
  }, [search, products])

  return (
    <div className="m-auto w-full h-full flex flex-col justify-start items-center text-white p-6">
      <h1 className="text-4xl mb-6 font-semibold">Rentabilidad de Productos</h1>

      <div className="w-full max-w-md mb-8">
        <Input
          type="text"
          placeholder="Buscar por nombre o ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="text-black"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-gray-400 mt-6">No hay productos que coincidan</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full max-w-6xl mt-4">
          {filtered.map((item) => (
            <Card key={item.producto_id} className="p-4 glass-card border border-gray-700 shadow-md">
              <CardTitle className="text-xl text-center mb-2">{item.nombre}</CardTitle>
              <div className="flex justify-between w-full py-1">
                <CardDescription>ID:</CardDescription>
                <CardDescription>{item.producto_id}</CardDescription>
              </div>
              <div className="flex justify-between w-full py-1">
                <CardDescription>Precio público:</CardDescription>
                <CardDescription>${item.precio_publico}</CardDescription>
              </div>
              <div className="flex justify-between w-full py-1">
                <CardDescription>Costo:</CardDescription>
                <CardDescription>${item.costo}</CardDescription>
              </div>
              <div className="flex justify-between w-full py-1">
                <CardDescription>Rentabilidad:</CardDescription>
                <CardDescription>${item.rentabilidad}</CardDescription>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
