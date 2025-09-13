import { useEffect, useState } from "react";
import type Categoria from "../../../models/Categoria";
import { useNavigate, useParams } from "react-router-dom";
import { buscar, deletar } from "../../../services/Service";

function DeletarCategoria() {
    const [categoria, setCategoria] = useState<Categoria | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const { id } = useParams<{ id?: string }>();
    const navigate = useNavigate();

    
    async function buscarPorId(id: string) {
        try {
            await buscar(`/categoria/${id}`, setCategoria);
        } catch (error) {
            console.error("Erro ao buscar categoria:", error);
        }
    }

    useEffect(() => {
        if (id) {
            buscarPorId(id);
        }
    }, [id]);

    
    function retornar() {
        navigate("/categoria");
    }

    
    async function deletarCategoria() {
        if (!id) return;

        setIsLoading(true);

        try {
            await deletar(`/categoria/${id}`);
            alert("Categoria apagada com sucesso!");
            retornar();
        } catch (error: any) {
            console.error(error);
            if (error.toString().includes("401")) {
                alert("Você não tem permissão para deletar esta categoria.");
            } else {
                alert("Erro ao deletar a categoria.");
            }
        } finally {
            setIsLoading(false);
        }
    }

    if (!categoria) {
        return <div>Carregando...</div>;
    }

    return (
        <div className="container w-1/3 mx-auto">
            <h1 className="text-4xl text-center my-4">Deletar</h1>
            <p className="text-center font-semibold mb-4">
                Você tem certeza de que deseja apagar o cadastro a seguir?
            </p>
            <div className="border flex flex-col rounded-2xl overflow-hidden justify-between">
                <header className="py-2 px-6 bg-sky-600 text-white font-bold text-2xl">
                    {categoria.nome || "Categoria"}
                </header>
                <p className="p-8 text-3xl bg-slate-200 h-full">{categoria.descricao}</p>
                <div className="flex">
                    <button
                        className="text-slate-100 bg-red-400 hover:bg-red-600 w-full py-2"
                        onClick={retornar}
                    >
                        Não
                    </button>
                    <button
                        className="w-full text-slate-100 bg-sky-400 hover:bg-sky-600 flex items-center justify-center"
                        onClick={deletarCategoria}
                    >
                        {isLoading ? "Apagando..." : "Sim"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DeletarCategoria;



