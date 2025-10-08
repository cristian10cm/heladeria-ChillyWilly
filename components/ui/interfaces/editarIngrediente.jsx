
import * as Dialog from "@radix-ui/react-dialog"
import { Input } from "../input"
import { Button } from "../button"
import { useState, useEffect } from "react"
import { supabase } from  "../../../src/lib/client"
import { toast } from "sonner"

export default function EditarIngrediente({ isOpen, onClose, ingredienteSeleccionado, onUpdate }) {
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

  useEffect(() => {
    if (ingredienteSeleccionado) setIngrediente(ingredienteSeleccionado)
  }, [ingredienteSeleccionado])

  const submit = async (e) => {
    e.preventDefault()
    const { data, error } = await supabase
      .from("ingredientes")
      .update({
        nombre: ingrediente.nombre,
        precio: parseFloat(ingrediente.precio),
        calorias: parseInt(ingrediente.calorias),
        inventario: parseInt(ingrediente.inventario),
        es_vegetariano: ingrediente.es_vegetariano,
        es_sano: ingrediente.es_sano,
        tipo: ingrediente.tipo,
        sabor: ingrediente.sabor,
      })
      .eq("id", ingrediente.id)
      .select()
      if(data) toast.success("Ingrediente actualizado con éxito")
    if (error) {
      console.error("Error al actualizar ingrediente:", error)
    } else {
      console.log("Ingrediente actualizado:", data)
      onUpdate?.(data[0])
      onClose()
    }
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30" />
        <Dialog.Content className="fixed z-40 bg-white/10 backdrop-blur-sm top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  p-6 rounded-lg w-full max-w-md">
          <form onSubmit={submit} className="flex flex-col gap-4">
            <Input
              type="text"
              placeholder="Nombre del ingrediente"
              value={ingrediente.nombre}
              onChange={(e) => setIngrediente({ ...ingrediente, nombre: e.target.value })}
            />
            <Input
              type="number"
              placeholder="Precio"
              value={ingrediente.precio}
              onChange={(e) => setIngrediente({ ...ingrediente, precio: e.target.value })}
            />
            <Input
              type="number"
              placeholder="Calorías"
              value={ingrediente.calorias}
              onChange={(e) => setIngrediente({ ...ingrediente, calorias: e.target.value })}
            />
            <Input
              type="number"
              placeholder="Inventario"
              value={ingrediente.inventario}
              onChange={(e) => setIngrediente({ ...ingrediente, inventario: e.target.value })}
            />
            <Input
              type="text"
              placeholder="Tipo (base o complemento)"
              value={ingrediente.tipo}
              onChange={(e) => setIngrediente({ ...ingrediente, tipo: e.target.value })}
            />
            <Input
              type="text"
              placeholder="Sabor"
              value={ingrediente.sabor}
              onChange={(e) => setIngrediente({ ...ingrediente, sabor: e.target.value })}
            />

            <div className="flex gap-2 items-center">
              <input
                type="checkbox"
                id="vegetariano"
                checked={ingrediente.es_vegetariano}
                onChange={(e) => setIngrediente({ ...ingrediente, es_vegetariano: e.target.checked })}
              />
              <label htmlFor="vegetariano">¿Es vegetariano?</label>
            </div>

            <div className="flex gap-2 items-center">
              <input
                type="checkbox"
                id="sano"
                checked={ingrediente.es_sano}
                onChange={(e) => setIngrediente({ ...ingrediente, es_sano: e.target.checked })}
              />
              <label htmlFor="sano">¿Es sano?</label>
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <Button variant="outline" type="button" onClick={onClose}>
                Cancelar
              </Button>
              <Button type="submit">Guardar cambios</Button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
