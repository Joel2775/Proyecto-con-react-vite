
import { Link } from "react-router-dom"
export default function Book({item}){
    const booksContainerStyle = {
        display: 'flex',
        flexDirection: 'colum',
        widht:"300px"
    }

    const bookInfoStyle = {
        display: 'flex',
        flexDirection: 'colum',
        alignItems: 'center',
        textAlign: 'center',
        color: 'white',
        textDecoration: 'none'
    }

    return (
        <div style={booksContainerStyle}>
            <Link to={`/view/${item.id}`} style={bookInfoStyle}>
            <img src={item.portada} width="200" alt={item.titulo} />
            <div>{item.titulo}</div>
            </Link>
        </div>
    )
}