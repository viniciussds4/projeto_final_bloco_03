import Popup from "reactjs-popup"
import FormProduto from "../formproduto/FormProduto"

import 'reactjs-popup/dist-index.css';


function ModalPostagem() {
    return (
        <>
            <Popup
                trigger={
                    <button
                        className="border rounded px-4 py-2 hover:bg-sky-50 hover:text-sky-800">
                        Novo Produto
                    </button>
                }
                modal
                contentStyle={{
                    borderRadius: '1rem',
                    paddingBottom: '2rem'
                }}
            >
                <FormProduto />
            </Popup>
        </>
    )
}

export default ModalPostagem