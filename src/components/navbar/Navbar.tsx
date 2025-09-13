import { Link } from "react-router-dom"


function Navbar() {
    return (
        <>
            <div className="w-full flex justify-center py-4 bg-sky-900 text-white">
                <div className="container flex justify-between text-lg mx-8">
                    <Link to='/home' className="text-2xl font-bold">Farmagen</Link>

                    <div className="flex gap-4">
                        <Link to='/categoria' className='hover:underline'>Categorias</Link>
                        <Link to='/cadastrarcategoria' className='hover:underline'>Cadastrar Categoria</Link>
                        <Link to='/produto' className='hover:underline'>Produtos</Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar