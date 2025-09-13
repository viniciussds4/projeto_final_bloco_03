import { Link } from 'react-router-dom'
import type Categoria from '../../../models/Categoria'

interface CardCategoriaProps {
    categoria: Categoria
}

function CardProduto({categoria}: CardCategoriaProps) {
    return (
        <div className='border-slate-900 border 
            flex flex-col rounded overflow-hidden justify-between'>
                
            <div>
                <div className="flex w-full bg-sky-400 py-2 px-4 items-center gap-4">
                    <img src='./src/assets/medicamento_generico.jpg'
                         className='h-12 rounded-full' alt="" />
                    <h3 className='text-lg font-bold text-center uppercase'>
                        {categoria.nome}
                    </h3>
                </div>
                <div className='p-4 '>
                    <h4 className='text-lg font-semibold uppercase'>Titulo</h4>
                    <p>{categoria.nome}</p>
                    <p>Tipo: </p>
                    
                </div>
            </div>
            <div className="flex">
                <Link to='' className='w-full text-white bg-sky-400 
                    hover:bg-sky-800 flex items-center justify-center py-2'>
                    <button>Editar</button>
                </Link>
                <Link to='' className='text-white bg-red-400 
                    hover:bg-red-700 w-full flex items-center justify-center'>
                    <button>Deletar</button>
                </Link>
            </div>
        </div>
    )
}

export default CardProduto