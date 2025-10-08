'use client'

import { useState, useEffect } from 'react'
import { supabase } from '../src/lib/client'
import * as Dialog from '@radix-ui/react-dialog'
import { Button } from '../components/ui/button'
import { Card, CardTitle, CardDescription } from '../components/ui/card'
import { Input } from '../components/ui/input'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { LogIn } from 'lucide-react'

export default function InventarioConLogin() {
  const router = useRouter()
  const [products, setProductos] = useState([])
  const [filtered, setFiltered] = useState([])
  const [search, setSearch] = useState('')
  const [correo, setCorreo] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    const getProductos = async () => {
      const { data, error } = await supabase.from('productos').select('*')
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

  const login = async (e) => {
    e.preventDefault()
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('correo', correo)
      .eq('password', password)
      .single()

    if (error || !data) {
      toast.error('Error al ingresar, vuelve a intentarlo por favor')
      return
    }

    if (data.rol === 'admin') {
      localStorage.setItem('rol', 'admin')
      router.push('/admin')
    } else if (data.rol === 'empleado') {
      localStorage.setItem('rol', 'empleado')
      router.push('/roles/empleado')
    } else {
      localStorage.setItem('rol', 'cliente')
      router.push('/roles/cliente')
    }
  }

  return (
    <div className="m-auto w-full h-full flex flex-col justify-start items-center text-white p-6">
      <div className='flex gap-5 items-center'>
        <img src='/logo.jpg' className='rounded-2xl h-25 w-25'/>
        <h1 className="text-4xl mb-6 font-semibold">Bienvenido a la heladería ChillyWilly IceClub</h1>
      </div>
      <div className="w-full mt-12 mb-8 flex gap-4">
        <div className='flex w-full items-center gap-3'>
          <span className='font-bold'>Buscar producto:</span>
          <Input
          type="text"
          placeholder="Buscar por nombre o ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 m-auto "
        />
        </div>
        <Dialog.Root>
        <Dialog.Trigger asChild>
          <Button className="w-fit !p-5 flex-nowrap">
            <LogIn></LogIn>
            <span className=''>Ingresar</span>
          </Button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30" />
          <Dialog.Content className="fixed card-bg  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 bg-white/10 backdrop-blur-sm p-8 rounded-2xl w-[90%] max-w-sm">
          <img src={"/Chilly_Willy.webp"} className='h-25 w-25 absolute -top-10 left-38 sm:left-37'/>
            <Dialog.Title className="text-2xl font-bold mb-4 mt-15 text-center text-white">Iniciar Sesión</Dialog.Title>
            
            <form onSubmit={login} className="flex flex-col gap-4 "  >
              

              <Input
                type="email"
                placeholder="Correo"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
              />
              <Input
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Button type="submit" className="bg-white/10 text-white font-bold border-2 border-white/90">
                Ingresar
              </Button>
            </form>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      </div>

      


      {filtered.length === 0 ? (
        <p className="text-gray-400 mt-6">No hay productos que coincidan</p>
      ) : (
        <div className='w-full '>
          <CardTitle className="font-bold">Productos:</CardTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full max-w-6xl mt-4">
          {filtered.map((item) => (
            <Card key={item.id} className="p-4 glass-card border border-gray-700 shadow-md">
              <CardTitle className="text-xl text-center mb-2">{item.nombre}</CardTitle>
              <div className="flex justify-between w-full py-1">
                <CardDescription>ID:</CardDescription>
                <CardDescription>{item.id}</CardDescription>
              </div>
              <div className="flex justify-between w-full py-1">
                <CardDescription>Precio público:</CardDescription>
                <CardDescription>${item.precio_publico}</CardDescription>
              </div>
              <div className="flex justify-between w-full py-1">
                <CardDescription>Tipo:</CardDescription>
                <CardDescription>{item.tipo}</CardDescription>
              </div>
              <div className="flex justify-between w-full py-1">
                <CardDescription>Vaso:</CardDescription>
                <CardDescription>{item.vaso ?? 'N/A'}</CardDescription>
              </div>
              <div className="flex justify-between w-full py-1">
                <CardDescription>Volumen (oz):</CardDescription>
                <CardDescription>{item.volumen_onzas ?? 'N/A'}</CardDescription>
              </div>
            </Card>
          ))}
        </div>
        </div>
      )}
    </div>
  )
}
