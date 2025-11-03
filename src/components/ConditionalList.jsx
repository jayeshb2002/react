import { useState } from "react"

function ConditionalList() {
    const [input,setInput] = useState('');
    const [items,setItems] = useState([]);

    const addItem = () => {
    if (input.trim() !== "") {
            setItems([...items, input]);
            setInput("");
        }
    };
    const removeItem = (index) => {
        const filteredList = items.filter((_,i) => i !== index);
        setItems(filteredList);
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
                {items.length === 0 ? (
                <p>No items in the list</p>
            ) : (
            <ul>
                {items.map((item, index) => (
                    <li key={index}>
                    {item} <button onClick={() =>
                    removeItem(index)}>Remove</button>
                    </li>
                ))}
            </ul>
            )}
        </>
    )
}

export default ConditionalList
