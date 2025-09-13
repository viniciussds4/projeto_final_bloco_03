import { Link } from "react-router-dom"
import type Categorias from "../../../models/Categoria";

interface CardCategoriaProps{
    categorias: Categorias
}

function CardCategoria({ categorias }: CardCategoriaProps) {



    return (
        <div className="border flex flex-col rounded-2xl overflow-hidden justify-between">
            <header className="py-2 px-6 bg-sky-800 text-white font-bold text-2xl"></header>
            <p className='p-8 text-3xl bg-slate-200 h-full'>{categorias.descricao}</p>

            <div className="flex">
                <Link to={`/editarcategoria/${categorias.id}`}
                    className="w-full text-slate-100 bg-sky-400 hover:bg-sky-800 flex items-center justify-center py-2">
                    <button>Editar</button>
                </Link>

                <Link to={`/deletarcategoria/${categorias.id}`} 
                    className="text-slate-100 bg-red-400 hover:bg-red-700 w-full flex items-center justify-center py-2">
                    <button>Deletar</button>
                </Link>
            </div>

        </div>
    )
}

export default CardCategoria