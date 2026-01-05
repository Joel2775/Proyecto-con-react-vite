import { useState } from "react"
import { useAppContext } from "../store/store.jsx"
import Layout from "../components/layout.jsx"
import { useNavigate } from "react-router-dom"

export default function Create() {
    // Definir los estados para cada campo del formulario 
    const [titulo, setTitulo] = useState("")
    const [autor, setAutor] = useState("")
    const [portada, setPortada] = useState(null)
    const [introduccion, setIntroduccion] = useState("")
    const [completado, setCompletado] = useState(false)
    const [resena, setResena] = useState("")

    const store = useAppContext();
    const navegar = useNavigate();

    const inputStyles = {
        formContainer: {
            width: "400px",
            margin: "0 auto",
        },
        container: {
            display: "flex",
            flexDirection: "column",
            gap: "5px",
            margin: "15px 0",
        },
        title: {
            fontSize: "16px",
            textAlign: "left",
            color: 'white',
        },
        input: {
            padding: "10px",
            borderRadius: "5px",
            fontSize: "16px",
        },
    };


    const buttonStyle = {
        padding: "15px 20px",
        minWidth: "200px",
        border: "none",
        borderRadius: "5px",
        backgroundColor: "#1e9638",
        color: "white",
        fontWeigth: "bolder",
        fontSize: "18px",
    }

    function handleChange(e) {
        const name = e.target.name // accedemos al input name
        const value = e.target.value
        switch (name) {
            case "titulo":
                setTitulo(value)
                break
            case "autor":
                setAutor(value)
                break
            case "introduccion":
                setIntroduccion(value)
                break
            case "completado":
                setCompletado(e.target.checked)
                break
            case "resena":
                setResena(value)
                break
        }
    }

    function handleOnChangeFile(e) {
        const elemento = e.target
        const file = elemento.files[0]
        if (!file) return;

        const reader = new FileReader() //objeto nativo de JS que permite leer archivos

        reader.onloadend = function () { //cuando termine de cargar el archivo
            setPortada(reader.result.toString()) //convertir la imagen a string
        }

        reader.readAsDataURL(file)
    }

    function handleSubmit(e) { //Evita que el formulario envie toda la información y recargue la página
        e.preventDefault()

        const nuevoLibro = {
            id: crypto.randomUUID(),
            titulo,
            autor,
            portada,
            introduccion,
            completado,
            resena
        };

        //Todo: agregar el libro 
        store.createItem(nuevoLibro);
        navegar("/")
    }

    return (
        <Layout>
            <form onSubmit={handleSubmit} style={inputStyles.formContainer}>
                <div style={inputStyles.container}>
                    <div style={inputStyles.title}>Titulo</div>
                    <input type="text" name="titulo" onChange={handleChange} value={titulo} style={inputStyles.input} />
                    <div style={inputStyles.title}>Autor</div>
                    <input type="text" name="autor" onChange={handleChange} value={autor} style={inputStyles.input} />
                    <div style={inputStyles.title}>Portada</div>
                    <input type="file" name="portada" onChange={handleOnChangeFile} style={inputStyles.input} />
                    <div>{!!portada ? <img src={portada} width="200" alt="Portada del libro" /> : null}</div>
                    <div style={inputStyles.title}>Introducción</div>
                    <input type="text" name="introduccion" onChange={handleChange} value={introduccion} style={inputStyles.input} />
                    <div style={inputStyles.title}>Completado</div>
                    <input type="checkbox" name="completado" onChange={handleChange} checked={completado} style={inputStyles.input} />
                    <div style={inputStyles.title}>Reseña</div>
                    <input type="text" name="resena" onChange={handleChange} value={resena} style={inputStyles.input} />
                </div>
                <input type="submit" value={"Agregar Libro"} style={buttonStyle}/>
            </form>
        </Layout>
    )
}