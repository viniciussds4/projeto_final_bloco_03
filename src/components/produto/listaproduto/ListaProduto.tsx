import { useEffect, useState } from "react"
import { SyncLoader } from "react-spinners";
import { buscar } from "../../../services/Service";
import type Categoria from "../../../models/Categoria";
import CardCategoria from "../../categoria/cardcategoria/CardCategoria";
import { useParams } from "react-router-dom";

function ListaCategoria() {


    const [isLoading, setIsLoading] = useState<boolean>(false)

    const [categoria, setCategoria] = useState<Categoria[]>([])

    const { id } = useParams<{id: string}>();

   async function buscarPorId(id: string) {
        await buscar(`/categoria/${id}`, setCategoria)
   }     

   useEffect(() => {
    if (id !== undefined) {
        buscarPorId(id)
    }
   }, [id])

    useEffect(() => {
        buscarCategoria()    
    }, [])

    async function buscarCategoria() {
        try {

            setIsLoading(true)

            await buscar('/categoria', setCategoria)
        } catch (error: any) {
            if (error.toString().includes('401'))
    
            setIsLoading(false)
        }
    }

    return (
        <>

            {isLoading && (
                <div className="flex justify-center w-full my-8">
                    <SyncLoader
                        color="#312e81"
                        size={32}
                    />
                </div>
            )}

            <div className="flex justify-center w-full my-4">
                <div className="container flex flex-col">

                    {(!isLoading && categoria.length === 0) && (
                            <span className="text-3xl text-center my-8">
                                Nenhuma Categoria foi encontrada!
                            </span>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 
                                    lg:grid-cols-3 gap-8">
                            {
                                categoria.map((categoria) => (
                                    <CardCategoria key={categoria.id} categorias={categoria}/>
                                ))
                            }
                    </div>
                </div>
            </div>
        </>
    )
}
export default ListaCategoria;