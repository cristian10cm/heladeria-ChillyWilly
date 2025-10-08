'use client'
import { supabase } from  "../../../src/lib/client"
import { useEffect, useState } from "react"
import { Card, CardDescription, CardTitle } from "../card"
import { Input } from "../input"
import { Button } from "../button"
import { toast } from "sonner"
const ProductosCliente = () => {
  const [products, setProductos] = useState([])
  const [filtered, setFiltered] = useState([])
  const [search, searchBar] = useState("")

  useEffect(() => {
    const getProductos = async () => {
    const { data, error } = await supabase.from('productos').select("*")
    if (error) {
      console.error('Ocurrió un error:', error)
    } else {
      setProductos(data)
      setFiltered(data)
    }
  }
  getProductos()
  }, [])

  useEffect(() => {
    const result = products.filter(
      (item) =>
        item.nombre.toLowerCase().includes(search.toLowerCase()) ||
        item.id.toString().includes(search)
    )
    setFiltered(result)
  }, [search, products])

  const venderProducto = async (producto, cantidad = 1) => {
    try {
      const total = producto.precio_publico * cantidad
      const { error: ventaError } = await supabase
        .from("ventas")
        .insert([
          {
            producto_id: producto.id,
            cantidad,
            total,
          },
        ])

      if (ventaError) throw ventaError

      const { data: ingredientes, error: ingError } = await supabase
        .from("producto_ingrediente")
        .select("ingrediente_id, ingredientes(inventario)")
        .eq("producto_id", producto.id)

      if (ingError) throw ingError

      for (const ing of ingredientes) {
        const nuevoInventario = Math.max(0, ing.ingredientes.inventario - cantidad)
        await supabase
          .from("ingredientes")
          .update({ inventario: nuevoInventario })
          .eq("id", ing.ingrediente_id)
      }

      toast.success(`Compra registrada con éxito`)
      getProductos()
    } catch (error) {
      toast.error("Error al comprar producto")
    } finally {
      
    }
  }

  return (
    <div className="m-auto w-full h-full flex flex-col justify-start items-center text-white p-6">
      <h1 className="text-4xl mb-6 font-bold">Productos</h1>
      <div className="w-full max-w-md mb-8">
        <Input
          type="text"
          placeholder="Buscar por nombre o ID..."
          value={search}
          onChange={(e) => searchBar(e.target.value)}
          className="text-white placeholder:text-white/80"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-gray-400">No hay productos que coincidan</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full max-w-6xl">
          {filtered.map((item) => (
            <Card key={item.id} className="p-8 glass-card border border-gray-700 shadow-md">
              <CardTitle className="text-xl text-center mb-2">{item.nombre}</CardTitle>

              <div className="flex justify-between w-full">
                <CardDescription>Precio público:</CardDescription>
                <CardDescription>${item.precio_publico}</CardDescription>
              </div>

              <div className="flex justify-between w-full">
                <CardDescription>Tipo:</CardDescription>
                <CardDescription>{item.tipo}</CardDescription>
              </div>

              <div className="flex justify-between w-full">
                <CardDescription>Vaso:</CardDescription>
                <CardDescription>{item.vaso ?? "N/A"}</CardDescription>
              </div>

              <div className="flex justify-between w-full">
                <CardDescription>Volumen:</CardDescription>
                <CardDescription>{item.volumen_onzas ?? "N/A"}</CardDescription>
              </div>

              
              <div className="flex justify-center mt-6">
                <Button
                  onClick={() => venderProducto(item)}
              
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                 Comprar
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductosCliente
