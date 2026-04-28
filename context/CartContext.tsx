"use client"

import { Frete } from "@/types/Frete";
import { Produto } from "@/types/Produto"
import { createContext, ReactNode, useContext, useState } from "react";


interface CartContextType {

    produto: Produto| null;
    frete: Frete| null;
    setProduto: (produto: Produto) => void
    setFrete: (frete: Frete) => void
}

const cartContext = createContext<CartContextType | undefined>(undefined)

//0 Provider

export function CartProvider({children}: {children: ReactNode}){
    const [produto, setProduto ] = useState<Produto| null>(null)
    const [frete, setFrete] = useState<Frete | null>(null)

    return(
        <cartContext.Provider value ={{produto, frete, setProduto, setFrete}}>
            {children}
        </cartContext.Provider>
    )
 }

  export const useCart = () => {
        const context = useContext(cartContext)
        if(!context) throw new Error("Esqueceu o provider no Layout")
            return context 
    }