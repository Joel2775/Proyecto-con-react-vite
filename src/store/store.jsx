import { createContext, useContext, useState } from "react"

const AppContext = createContext({
    items: [],
    createItem: () => {},
    getItem: () => {},
    updateItem: () => {},
    deleteItem: () => {},
});

export default function Store({ children }) {

    const [items, setItems] = useState([]);

    function createItem(item) {
        setItems(prev => [...prev, item]);
    }

    function getItem(id) {
        return items.find(item => item.id === id);
    }

    function updateItem(item) {
        setItems(prev =>
            prev.map(i => i.id === item.id ? { ...item } : i)
        );
    }

    function deleteItem(id) {
        setItems(prev => prev.filter(item => item.id !== id));
    }

    return (
        <AppContext.Provider
            value={{ items, createItem, getItem, updateItem, deleteItem }}
        >
            {children}
        </AppContext.Provider>
    );
}

export function useAppContext() {
    return useContext(AppContext);
}
