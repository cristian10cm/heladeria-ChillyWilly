'use client'
import NavAdmin from "../../../components/ui/nav-admin"
import { useEffect, useState } from "react"
import { CardTitle } from "../../../components/ui/card"
import ProductosCliente from "../../../components/ui/interfaces/productos-cliente"
const cliente = ()=>{ 
    const [option,setOption] = useState('Productos')
    
    useEffect(()=>{
        const rol = localStorage.getItem('rol')
        if(!rol) return
        if(rol !== 'cliente'){
            window.location.href = '/'
        }
    },[])
    return(
        <>
            <main className="relative flex h-full w-full">
                <NavAdmin cliente={true} onSelect={setOption}>
                </NavAdmin>
                 
                <div className="flex-1 ml-[90px] sm:ml-[200px] h-full pt-10 pb-10 ">
                    <CardTitle className="text-3xl font-bold mb-4 mt-4 ml-5 ">Panel del cliente</CardTitle>
                    {option === 'Productos' && <ProductosCliente></ProductosCliente> }

                </div>
            </main>
        
        </>
    )
}
export default cliente