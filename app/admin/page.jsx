'use client'
import NavAdmin from "../../components/ui/nav-admin"
import Inventario from "../../components/ui/interfaces/inventario"
import { useEffect, useState } from "react"
import InventarioIngredientes from "../../components/ui/interfaces/ingredientes"
import { supabase } from "../../src/lib/client"
import Ventas from "../../components/ui/interfaces/ventas"
import { CardTitle } from "../../components/ui/card"
import RentabilidadProductos from '../../components/ui/interfaces/rentabilidad'
const Admin = ()=>{ 
    const [option,setOption] = useState('Productos')
    const rentabilidad = async()=>{
        const { data, error } = await supabase.from('v_rentabilidad_producto').select('*')
        console.log(data)
    }
    useEffect(()=>{
        
        const rol = localStorage.getItem('rol')
        if(!rol) return
        if(rol !== 'admin'){
            window.location.href = '/'
        }
    },[])
    return(
        <>
            <main className="relative flex h-full w-full">
                <NavAdmin admin={true} onSelect={setOption}>
                </NavAdmin>
                <div className="flex-1 ml-[90px] sm:ml-[200px] h-full pt-10 pb-10 ">
                    <CardTitle className="text-3xl font-bold mb-4 mt-4 ml-5 ">Panel de Administrador</CardTitle>
                    {option === 'Productos' && <Inventario></Inventario> }
                    {option === 'Inventario' && <InventarioIngredientes></InventarioIngredientes> }
                    {option === 'Ventas' && <Ventas></Ventas> }
                    {option === 'Rentabilidad' && <RentabilidadProductos></RentabilidadProductos> }
                </div>
            </main>
        
        </>
    )
}
export default Admin