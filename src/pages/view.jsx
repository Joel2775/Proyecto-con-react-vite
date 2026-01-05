import { useParams } from "react-router-dom"
import Layout from "../components/layout"
import { useAppContext } from "../store/store";
import { useEffect, useState } from "react";

export default function View() {
    const [item, setItem] = useState(null);
    const params = useParams();
    const store = useAppContext();

    useEffect(() => {
        const book = store.getItem(params.bookID);
        setItem(book);
    }, [])

    const itemStyles = {
        container: {
            display: "flex",
            gap: "20px",
            color: "white",
            width: "800px",
            margin: "0 auto",
        }
    }

    if (!item) {
        return <Layout>Item not found</Layout>
    }

    return (
        <Layout>
            <div style={itemStyles.container}>
                <div>
                    <div>{item?.portada ? <img src={item?.portada} width="400" /> : ""}</div>
                </div>
                <div>
                    <h2>{item?.titulo}</h2>
                    <div>{item?.autor}</div>
                    <div>{item?.introduccion}</div>
                    <div>{item?.completado ? 'Leido' : 'Por terminar'}</div>
                    <div>{item?.resena}</div>
                </div>
            </div>
        </Layout>
    )
}