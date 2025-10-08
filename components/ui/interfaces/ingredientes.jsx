'use client'
import { useEffect, useState } from "react"
import { supabase } from  "../../../src/lib/client"
import { Card, CardDescription, CardTitle } from "../card"
import { Input } from "../input"
import { Button } from "../button"
import { Edit2, Trash2 } from "lucide-react"
import CrearIngrediente from "../crear-ingrediente"
import EditarIngrediente from "./editarIngrediente"
import { toast } from "sonner"
const InventarioIngredientes = () => {
  const [ingredientes, setIngredientes] = useState([])
  const [filtro, setFiltro] = useState("")
  const [loading, setLoading] = useState(true)
  const [crearOpen, setCrearOpen] = useState(false)
  const [openEdit, setOpenEdit] = useState(false)
  const [ingredienteActual, setIngredienteActual] = useState(null)
  useEffect(() => {
    const getIngredientes = async () => {
      setLoading(true)
      const { data, error } = await supabase.from("ingredientes").select("*")

      if (error) {
        console.error("Error al obtener ingredientes:", error)
      } else {
        setIngredientes(data)
      }
      setLoading(false)
    }

    getIngredientes()
  }, [])
  // const newIngrediente = async()=>{
  //     const {data,error}= await supabase.from('ingredientes').insert([])
  // }
  const deleteIngrediente = async(id)=>{
    const {data,error}= await supabase.from('ingredientes').delete().eq('id',id)
     if(error){
       console.log(error)
      toast.error('No se pudo eliminar el ingrediente')
       
    }else{
      toast.success('Ingrediente eliminado')
        setIngredientes(ingredientes.filter(ing=>ing.id !== id))
    }
  }
  const ingredientesFiltrados = ingredientes.filter(
    (item) =>
      item.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
      item.id.toString().includes(filtro)
  )

  return (
    <div className="m-auto w-full h-full flex flex-col justify-center items-center text-white">
      <h1 className="text-4xl mb-4">Inventario de Ingredientes</h1>

      <div className="w-full  max-w-md mb-6 flex gap-3 items-center">
        <CardDescription>Buscar:</CardDescription>
        <Input
          type="text"
          placeholder="Buscar por nombre o ID..."
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="w-full"
        />
        <Button onClick={()=>setCrearOpen(true)}>Crear ingrediente</Button>
      </div>

      {loading ? (
        <p>Cargando ingredientes...</p>
      ) : ingredientesFiltrados.length === 0 ? (
        <p>No hay ingredientes encontrados</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {ingredientesFiltrados.map((item) => (
            <Card key={item.id} className="p-4 bg-gray-800 text-white flex justify-between flex-col">
              <CardTitle className="text-xl mb-2">{item.nombre}</CardTitle>

              <div className="space-y-1">
            <div className="flex justify-between w-full ">
                <CardDescription>ID:</CardDescription>
                <CardDescription>{item.id}</CardDescription>
              </div>

              <div className="flex justify-between w-full ">
                <CardDescription>Precio:</CardDescription>
                <CardDescription>${item.precio}</CardDescription>
              </div>

              <div className="flex justify-between w-full">
                <CardDescription>Calorías:</CardDescription>
                <CardDescription>{item.calorias}</CardDescription>
              </div>

              <div className="flex justify-between w-full">
                <CardDescription>Inventario:</CardDescription>
                <CardDescription>{item.inventario}</CardDescription>
              </div>

              <div className="flex justify-between w-full ">
                <CardDescription>Vegetariano:</CardDescription>
                <CardDescription>{item.es_vegetariano ? "Sí" : "No"}</CardDescription>
              </div>

              <div className="flex justify-between w-full ">
                <CardDescription>Sano:</CardDescription>
                <CardDescription>{item.es_sano ? "Sí" : "No"}</CardDescription>
              </div>

              <div className="flex justify-between w-full ">
                <CardDescription>Tipo:</CardDescription>
                <CardDescription>{item.tipo}</CardDescription>
              </div>

              <div className="flex justify-between w-full ">
                <CardDescription>Sabor:</CardDescription>
                <CardDescription>{item.sabor || "—"}</CardDescription>
              </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Button onClick={()=>{setOpenEdit(true),setIngredienteActual(item)}}><Edit2></Edit2> Editar</Button>
                <Button onClick={()=>{deleteIngrediente(item.id)}}> <Trash2></Trash2>Eliminar</Button>
              </div>
            </Card>
          ))}
        </div>
      )}
      <CrearIngrediente 
       isOpen={crearOpen}
       onClose={()=>setCrearOpen(false)} 
       onCreate={(newIng)=>setIngredientes([...ingredientes,newIng])}>
      </CrearIngrediente>
      <EditarIngrediente
        isOpen={openEdit}
        onClose={() => setOpenEdit(false)}
        ingredienteSeleccionado={ingredienteActual}
        onUpdate={(actualizado) =>
        setIngredientes((prev) =>
          prev.map((i) => (i.id === actualizado.id ? actualizado : i))
        )
        }
      />
    </div>
  )
}

export default InventarioIngredientes
