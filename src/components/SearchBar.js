import React from "react";

function SearchBar({ inputValue, setInputValue, onSearch }) {


    function handleClick() {
        onSearch(inputValue);

        
    }

    function handleChange(e) {
        const value = e.target.value;
        setInputValue(value);

        if (value === "") {
            onSearch("");
        }
    }
    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Search listings..."
                value={inputValue}
                onChange={handleChange}
            />

            <button onClick={handleClick} className="search-btn">
                🔍
            </button>
        </div>
    );
}

export default SearchBar;
