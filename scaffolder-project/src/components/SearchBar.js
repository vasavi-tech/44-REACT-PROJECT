import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";

const SearchBar = () => {
    const { searchUsers } = useContext(UserContext);

    return (
        <input
            type="text"
            placeholder="Search by name..."
            onChange={(e) => searchUsers(e.target.value)}
            className="search-bar"
        />
    );
};

export default SearchBar;
