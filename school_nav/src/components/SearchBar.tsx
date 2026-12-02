import { useState } from "react";
import "../components_css/SearchBar.css"

type SearchBarProps = {
    onSearch: (from: string, destination: string) => void;
};

function SearchBar({ onSearch }: SearchBarProps) {

    const [from, setFrom] = useState("");
    const [destination, setDestination] = useState("");

    return (
        <div className="search-container">

            <input
                type="text"
                placeholder="Starting point (default: campus center)"
                value={from}
                onChange={(event) => {
                    setFrom(event.target.value);
                }}
            />

            <div className="search-row">
                <input
                    type="text"
                    placeholder="Where do you want to go?"
                    value={destination}
                    onChange={(event) => {
                        setDestination(event.target.value);
                    }}
                />

                <button onClick={() => onSearch(from, destination)}>
                    Search
                </button>
            </div>

        </div>
    );
}

export default SearchBar;
