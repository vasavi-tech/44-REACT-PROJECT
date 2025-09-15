import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";
import UserCard from "../components/UserCard";
import UserForm from "../components/UserForm";
import SearchBar from "../components/SearchBar";

const Dashboard = () => {
    const { users } = useContext(UserContext);

    return (
        <div className="dashboard">
            <h1>User Dashboard</h1>
            <SearchBar />
            <UserForm />
            <div className="user-list">
                {users.map((u) => (
                    <UserCard key={u.id} user={u} />
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
