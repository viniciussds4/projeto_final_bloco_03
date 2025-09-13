import CardCategoria from "../cardcategoria/CardCategoria"
import { useEffect, useState } from "react"
import { buscar } from "../../../services/Service"
import type Categoria from "../../../models/Categoria"
import { SyncLoader } from "react-spinners"

function ListaCategoria() {
    const [isLoading] = useState(false);

    const [categorias, setCategorias] = useState<Categoria[]>([])

    useEffect(() => {
        buscarCategorias()
    }, [])

    async function buscarCategorias() {
        try {
            await buscar("/categoria", setCategorias)
        } catch (error) {
            console.error("Erro ao buscar categorias:", error)
        }
    }

    return (
        <>
            {isLoading && (
                <SyncLoader
                    color="#312e81"
                    size={32}
                />
            )}
            <div className="flex justify-center w-full my-4">
                <div className="container flex flex-col">
                    {(!isLoading && categorias.length === 0) && (
                        <span className="text-3xl text-center my-8">
                            Nenhum Tema foi encontrado!
                        </span>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {
                            categorias.map((categorias) => (
                                <CardCategoria key={categorias.id} categorias={categorias} />
                            ))
                        }

                    </div>
                </div>
            </div>
        </>
    )
}

export default ListaCategoria
