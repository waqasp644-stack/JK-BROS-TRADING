import React,{createContext,useContext,useMemo,useState} from 'react';
const CartContext=createContext();
export function CartProvider({children}){const [cart,setCart]=useState([]);const addToCart=p=>setCart(c=>{const e=c.find(x=>x.id===p.id);return e?c.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x):[...c,{...p,qty:1}]});const updateQty=(id,qty)=>setCart(c=>c.map(x=>x.id===id?{...x,qty:Math.max(1,qty)}:x));const remove=id=>setCart(c=>c.filter(x=>x.id!==id));const total=useMemo(()=>cart.reduce((s,x)=>s+x.price*x.qty,0),[cart]);return <CartContext.Provider value={{cart,addToCart,updateQty,remove,total}}>{children}</CartContext.Provider>}
export const useCart=()=>useContext(CartContext);
