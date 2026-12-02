import { useState } from "react";
import "../components_css/SearchBar.css"

type SearchBarProps = {
    onSearch: (destination: string) => void;
};

function SearchBar({ onSearch }: SearchBarProps) {

    const [destination, setDestination] = useState("");

    return (
        <div className="search-container">

            <input
                type="text"
                placeholder="Where do you want to go?"
                value={destination}
                onChange={(event) => {
                    setDestination(event.target.value);
                }}
            />

            <button onClick={() => onSearch(destination)}>
                Search
            </button>

        </div>
    );
}

export default SearchBar;
