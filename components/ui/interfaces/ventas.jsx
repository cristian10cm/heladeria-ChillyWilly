'use client'
import { supabase } from  "../../../src/lib/client"
import { useEffect, useState } from "react"
import {Card, CardDescription, CardTitle} from "../card"
import { Input } from "../input"

const Ventas = () => {
  const [ventas, setVentas] = useState([])
  const [filtered, setFiltered] = useState([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(false)
  useEffect(() => {
      const getVentas = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from("ventas")
        .select(`
          id,
          cantidad,
          total,
          fecha,
          producto_id,
          productos(nombre, tipo)
        `)
        .order("fecha", { ascending: false })

      if (error) throw error

      setVentas(data)
      setFiltered(data)
    } catch (err) {
      console.error("Error al traer ventas:", err)
    } finally {
      setLoading(false)
    }
  }
  getVentas()
  }, [])



  useEffect(() => {
    const result = ventas.filter(
      (item) =>
        item.productos?.nombre.toLowerCase().includes(search.toLowerCase()) ||
        item.producto_id.toString().includes(search)
    )
    setFiltered(result)
  }, [search, ventas])

  return (
    <div className="m-auto w-full h-full flex flex-col justify-start items-center text-white p-6">
      <h1 className="text-4xl mb-6 font-semibold">Ventas</h1>
      <div className="w-full max-w-md mb-8">
        <Input
          type="text"
          placeholder="Buscar por nombre o ID de producto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="text-white placeholder:text-white/80"
        />
      </div>

      {loading ? (
        <p className="text-gray-400">Cargando ventas...</p>
      ) : filtered.length === 0 ? (
        <p className="text-gray-400">No hay ventas registradas</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full max-w-6xl">
          {filtered.map((item) => (
            <Card key={item.id} className="p-6 glass-card border border-gray-700 shadow-md">
              <CardTitle className="text-lg text-center mb-2">
                {item.productos?.nombre ?? "Producto desconocido"}
              </CardTitle>

              <div className="flex justify-between w-full">
                <CardDescription>ID Venta:</CardDescription>
                <CardDescription>{item.id}</CardDescription>
              </div>

              <div className="flex justify-between w-full">
                <CardDescription>ID Producto:</CardDescription>
                <CardDescription>{item.producto_id}</CardDescription>
              </div>

              <div className="flex justify-between w-full">
                <CardDescription>Tipo:</CardDescription>
                <CardDescription>{item.productos?.tipo ?? "N/A"}</CardDescription>
              </div>

              <div className="flex justify-between w-full">
                <CardDescription>Cantidad:</CardDescription>
                <CardDescription>{item.cantidad}</CardDescription>
              </div>

              <div className="flex justify-between w-full">
                <CardDescription>Total:</CardDescription>
                <CardDescription>${item.total}</CardDescription>
              </div>

              <div className="flex justify-between w-full">
                <CardDescription>Fecha:</CardDescription>
                <CardDescription>
                  {new Date(item.fecha).toLocaleString("es-CO")}
                </CardDescription>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default Ventas
