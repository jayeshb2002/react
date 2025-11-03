import { useState } from "react"

function Form() {
    const [form, setForm] = useState({ name: "", email: "" , password: ""});
    const [submittedData, setSubmittedData] = useState(null);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const {name, value} = e.target;
        setForm({...form, [name] : value});
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        if(!form.name || !form.email || !form.password){
            setError("All fields are required");
        } else {
            setError('');
            setSubmittedData(form);
            setForm({ name: "", email: "" , password: ""});
        }
    };
    return (
        <>
            <h2>Signup Form</h2>
            <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Name"
            />
            <br />
            <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
            />
            <br />
            <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Password"
            />
            <br />
            <button type="submit">Submit</button>
            </form>
                {error && <p style={{ color: "red" }}>{error}</p>}
            {submittedData && (
            <div>
                <h3>Submitted Data:</h3>
                <p>Name: {submittedData.name}</p>
                <p>Email: {submittedData.email}</p>
                <p>Password: {submittedData.password}</p>
            </div>
            )}
        </>
    )
}

export default Form
