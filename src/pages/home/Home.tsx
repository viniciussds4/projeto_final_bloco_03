import ListaCategoria from "../../components/produto/listaproduto/ListaProduto"


function Home() {
    return (
        <>
            <div className='bg-sky-900 flex justify-center'>
                <div className='container grid grid-cols-2 text-white'>
                    <div className='flex flex-col gap-4 items-center justify-center py-4'>
                        <h2 className='text-5xl font-bold'>
                            FARMGEN
                        </h2>
                        <p className='text-xl'>
                            A farmacia que cuida a gerações.
                        </p>

                    </div>

                    <div className="flex justify-center ">
                        <img
                            src='./src/assets/bghome.jpg'
                            alt='Image Page Home'
                            className="w-2/3"
                        />
                    </div>
                </div>
            </div>
             <ListaCategoria />
        </>
    )
}

export default Home