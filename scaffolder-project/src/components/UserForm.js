import React, { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";

const UserForm = () => {
    const { addUser } = useContext(UserContext);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        company: { name: "" },
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === "company") {
            setFormData({ ...formData, company: { name: value } });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        addUser(formData);
        setFormData({ name: "", email: "", phone: "", company: { name: "" } });
    };

    return (
        <form onSubmit={handleSubmit} className="user-form">
            <input type="text" name="name" value={formData.name} placeholder="Name" onChange={handleChange} required />
            <input type="email" name="email" value={formData.email} placeholder="Email" onChange={handleChange} required />
            <input type="text" name="phone" value={formData.phone} placeholder="Phone" onChange={handleChange} required />
            <input type="text" name="company" value={formData.company.name} placeholder="Company" onChange={handleChange} required />
            <button type="submit">Add User</button>
        </form>
    );
};

export default UserForm;
