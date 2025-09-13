import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom"
import type Categoria from "../../../models/Categoria";
import { atualizar, buscar, cadastrar } from "../../../services/Service";


function FormCategoria() {

    
    const navigate = useNavigate();
    const [categoria, setCategoria] = useState<Categoria>({ id: 0, nome: "", descricao: "" });
    const { id } = useParams<{ id?: string }>();

    async function buscarPorId(id: string) {
        await buscar(`/categoria/${id}`, setCategoria);
    }

    useEffect(() => {
        if (id) {
            buscarPorId(id);
        }
    }, [id]);

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        setCategoria({ ...categoria, [name]: value });
    }

    function retornar() {
        navigate('/categoria')
    }

    async function gerarNovaCategoria(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (id !== undefined) {

            await atualizar(`/categoria`, categoria, setCategoria)
            alert('Categoria atualizada')
        } else {
            await cadastrar(`/categoria`, categoria, setCategoria)
            alert('Categoria cadastrada')
        }
    }

  return (
    <div className="container flex flex-col mx-auto items-center">
        <h1 className="text-4xl text-center my-8">Cadastrar Produto</h1>

        <form className="flex flex-col w-1/2 gap-4">
            <div className="flex flex-col gap-2">
                <label htmlFor="titulo">Produto</label>
                <input
                    type="text"
                    placeholder="Titulo"
                    name="titulo"
                    required
                    className="border-2 border-slate-700 rounded p-2"
                    />
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="titulo"> Tipo de produto</label>
                <input
                    type="text"
                    placeholder="Texto"
                    name="texto"
                    required
                    className="border-2 border-slate-700 rounded p-2"
                    />
            </div>
            <div className="flex flex-col gap-2">
                <p>Categoria do produto</p>
                <select name="categoria" id="categoria" className="border p-2 border-slate-800 rounded" >
                    <option value="" selected disabled>Selecione uma categoria</option>

                    <>
                        <option>Categoria 1</option>
                    </>
                </select>
            </div>
            <button
                type="submit"
                className="rounded disabled:bg-slate-200 bg-sky-400 hover:bg-sky-800 
                        text-white font-bold w-1/2 mx-auto py-2 flex justify-center"
                        >
                            Cadastrar
                        </button>
        </form>
    </div>
  )
}

export default FormCategoria