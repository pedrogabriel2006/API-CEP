"use client"

import { useCart } from "@/context/CartContext"
import { useRouter } from "next/navigation"

export default function ProductCard({produto}:any ){

    const router = useRouter()

    const {setProduto} = useCart()

    function comprar(){

        setProduto({
            id: produto.id,
            title: produto.title,
            preco: produto.preco,
            image: produto.image
        })
        router.push("/Checkout")
      }

      return(
        <div className="border p-4 rounded shadow">
        <img src={produto.image} alt= ""
        className="h-40 object-container mx-auto"
        />
        <h2 className="font-bold mt-2">
            {produto.title}
        </h2>
        <p className=" text-green-600 font-bold">
            R$ {produto.price}
        </p>
        <button onClick={comprar}
        className=" bg-blue text-white w-full at-3 p-2 rounded">
            Comprar
        </button>
      </div>
      )
}