import { useState } from "react"

function ListComponent() {
    const [items,setItems] = useState([]);
    const [input,setInput] = useState('');

    const addItem = () => {
        if(input.trim() !== ''){
            setItems([...items,input]);
            setInput('');
        }
    }
    const removeItem = (index) => {
        const newItems = items.filter((_, i) => i !== index);
        setItems(newItems);
    }
    return (
        <>
            <h2>Todo List</h2>
            <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter item"
            />
            <button onClick={addItem}>Add</button>
            <ul>
            {items.map((item, index) => (
                <li key={index}>
                {item} <button onClick={() =>
                removeItem(index)}>Remove</button>
                </li>
            ))}
            </ul>
        </>
    )
}

export default ListComponent
