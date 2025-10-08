'use client'
import * as Dialog from "@radix-ui/react-dialog"
import { DialogContent } from "@radix-ui/react-dialog"
import { Input } from "./input"
import { Button } from "./button"
import { useState } from "react"
import { supabase } from '../../src/lib/client'
import { toast } from "sonner"

const CrearIngrediente = ({ isOpen, onClose, onCreate }) => {
  const [ingrediente, setIngrediente] = useState({
    nombre: "",
    precio: "",
    calorias: "",
    inventario: "",
    es_vegetariano: false,
    es_sano: true,
    tipo: "",
    sabor: "",
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setIngrediente((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    const { data, error } = await supabase.from("ingredientes").insert([
      {
        nombre: ingrediente.nombre,
        precio: parseFloat(ingrediente.precio),
        calorias: parseInt(ingrediente.calorias),
        inventario: parseInt(ingrediente.inventario),
        es_vegetariano: ingrediente.es_vegetariano,
        es_sano: ingrediente.es_sano,
        tipo: ingrediente.tipo,
        sabor: ingrediente.sabor,
      },
    ])

    if (error) {
      toast.error("No se pudo crear el ingrediente")
    } else {
      toast.success("Ingrediente creado con éxito")
      //aca le mando el ultimo ingrdiente que creo para que lo tome como prop el otro componente
      onCreate?.(data[0])
      onClose() 
      setIngrediente({
        nombre: "",
        precio: "",
        calorias: "",
        inventario: "",
        es_vegetariano: false,
        es_sano: true,
        tipo: "",
        sabor: "",
      })
    }

    setLoading(false)
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 " />
        <DialogContent className="fixed z-40 bg-white/10 backdrop-blur-sm top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2   p-6 rounded-xl shadow-lg w-full max-w-md">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-center mb-2">
              Crear Ingrediente
            </h2>

            <Input
              name="nombre"
              placeholder="Nombre del ingrediente"
              value={ingrediente.nombre}
              onChange={handleChange}
              required
            />
            <Input
              name="precio"
              type="number"
              placeholder="Precio"
              value={ingrediente.precio}
              onChange={handleChange}
              required
            />
            <Input
              name="calorias"
              type="number"
              placeholder="Calorías"
              value={ingrediente.calorias}
              onChange={handleChange}
              required
            />
            <Input
              name="inventario"
              type="number"
              placeholder="Inventario"
              value={ingrediente.inventario}
              onChange={handleChange}
              required
            />
            <Input
              name="tipo"
              placeholder="Tipo (base o complemento)"
              value={ingrediente.tipo}
              onChange={handleChange}
              required
            />
            <Input
              name="sabor"
              placeholder="Sabor"
              value={ingrediente.sabor}
              onChange={handleChange}
              required
            />

            <div className="flex gap-2 items-center">
              <input
                type="checkbox"
                id="vegetariano"
                checked={ingrediente.es_vegetariano}
                onChange={(e) =>
                  setIngrediente({
                    ...ingrediente,
                    es_vegetariano: e.target.checked,
                  })
                }
              />
              <label htmlFor="vegetariano">Es vegetariano</label>
            </div>

            <div className="flex gap-2 items-center">
              <input
                type="checkbox"
                id="sano"
                checked={ingrediente.es_sano}
                onChange={(e) =>
                  setIngrediente({ ...ingrediente, es_sano: e.target.checked })
                }
              />
              <label htmlFor="sano">Es sano</label>
            </div>

            <div className="flex justify-end gap-3 mt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={loading}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Guardando..." : "Crear"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export default CrearIngrediente
