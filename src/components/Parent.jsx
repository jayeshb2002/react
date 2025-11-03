import React, { useState } from "react";
// Child Component
const Child = ({ updateMessage }) => {
    const [input, setInput] = useState("");
    const sendMessage = () => {
        updateMessage(input);
        setInput("");
    };
    return (
        <>
            <div>
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message"
            />
            </div>
            <button onClick={sendMessage}>Send to Parent</button>
        </>
    );
};

const Parent = () => {
    const [message, setMessage] = useState("No message yet");
    return (
        <div>
            <h2>Parent Component</h2>
            <p>Message from Child: {message}</p>
            <Child updateMessage={setMessage} />
        </div>
        );
    };
export default Parent;