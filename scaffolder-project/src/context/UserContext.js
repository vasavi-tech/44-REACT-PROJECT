import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);

    // Fetch users from API
    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
            .then(res => {
                setUsers(res.data);
                setFilteredUsers(res.data);
            })
            .catch(err => console.error(err));
    }, []);

    // Add new user (client-side only)
    const addUser = (user) => {
        const newUser = { id: users.length + 1, ...user };
        setUsers([...users, newUser]);
        setFilteredUsers([...users, newUser]);
    };

    // Search users
    const searchUsers = (query) => {
        if (!query) {
            setFilteredUsers(users);
        } else {
            setFilteredUsers(
                users.filter(u => u.name.toLowerCase().includes(query.toLowerCase()))
            );
        }
    };

    return (
        <UserContext.Provider value={{ users: filteredUsers, addUser, searchUsers }}>
            {children}
        </UserContext.Provider>
    );
};
