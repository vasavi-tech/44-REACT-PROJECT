import React, { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { UserContext } from "../context/UserContext";

const UserDetails = () => {
    const { id } = useParams();
    const { users } = useContext(UserContext);
    const user = users.find((u) => u.id.toString() === id);

    if (!user) return <h2>User not found</h2>;

    return (
        <div className="user-details">
            <h2>{user.name}</h2>
            <p><b>Email:</b> {user.email}</p>
            <p><b>Phone:</b> {user.phone}</p>
            <p><b>Company:</b> {user.company?.name}</p>
            <p><b>Address:</b> {user.address?.street}, {user.address?.city}</p>
            <p><b>Geo:</b> {user.address?.geo?.lat}, {user.address?.geo?.lng}</p>
            <Link to="/">⬅ Back to Dashboard</Link>
        </div>
    );
};

export default UserDetails;
