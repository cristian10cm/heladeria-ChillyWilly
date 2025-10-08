'use client'
import { Button } from "./button";
import { CircleDollarSignIcon, BookText, Store, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
const NavAdmin = ({ onSelect,cliente,admin }) => {
  const router = useRouter()
  return (
    <div className="fixed z-20 bg-blue-700/20 card-bg flex flex-col p-2 gap-10 top-0 h-full max-w-[90px] sm:max-w-[200px]">
      <img src="/logo.jpg" className="hidden sm:block rounded-2xl" />

      <div className="space-y-3">
               <Button variant="default" className="justify-start" onClick={() => onSelect("Productos")}>
          <Store />
          <span className="hidden sm:block">Productos</span>
        </Button>
        {
          !cliente ? 
          <>
          <Button variant="default" className="justify-start" onClick={() => onSelect("Inventario")}>
            <BookText />
            <span className="hidden sm:block">Inventario</span>
          </Button>

        <Button variant="default" className="justify-start" onClick={() => onSelect("Ventas")}>
          <CircleDollarSignIcon />
          <span className="hidden sm:block">Ventas</span>
        </Button>
          </>: ''
        }{
          admin?
          <Button variant="default" className="justify-start" onClick={() => onSelect("Rentabilidad")}>
            <BookText />
            <span className="hidden sm:block">Rentabilidad</span>
          </Button>:''
        }
      </div>

      <div className="flex-1 flex items-end">
        <Button  variant="default" className="justify-start mb-0 items-center" onClick={() =>router.push('/')}>
          <LogOut />
          <span className="hidden sm:block" >Salir</span>
        </Button>
      </div>
    </div>
  );
};
export default NavAdmin;