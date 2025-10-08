'use client'
import NavAdmin from "../../../components/ui/nav-admin"
import Inventario from "../../../components/ui/interfaces/inventario"
import { useEffect, useState } from "react"
import InventarioIngredientes from "../../../components/ui/interfaces/ingredientes"
import Ventas from "../../../components/ui/interfaces/ventas"
import { CardTitle } from "../../../components/ui/card"
const Empleado = ()=>{ 
    const [option,setOption] = useState('Productos')
    
    useEffect(()=>{
        const rol = localStorage.getItem('rol')
        if(!rol) return
        if(rol !== 'empleado'){
            window.location.href = '/'
        }
    },[])
    return(
        <>
            <main className="relative flex h-full w-full">
                <NavAdmin onSelect={setOption}>
                </NavAdmin>
                 
                <div className="flex-1 ml-[90px] sm:ml-[200px] h-full pt-10 pb-10 ">
                    <CardTitle className="text-3xl font-bold mb-4 mt-4 ml-5 ">Panel del empleado</CardTitle>
                    {option === 'Productos' && <Inventario></Inventario> }
                    {option === 'Inventario' && <InventarioIngredientes></InventarioIngredientes> }
                    {option === 'Ventas' && <Ventas></Ventas> }
                </div>
            </main>
        
        </>
    )
}
export default Empleado