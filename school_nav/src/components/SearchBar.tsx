import { useState } from "react";
import "../components_css/SearchBar.css"
import { buildings } from "../data/buildings";

type SearchBarProps = {
    onSearch: (from: string, destination: string) => void;
};

const MAX_SUGGESTIONS = 8;

// Buildings whose name or abbreviation contains the query, ranked so a
// match at the start of the name comes before one found in the middle.
function suggestionsFor(query: string): string[] {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
        return [];
    }
    return buildings
        .filter(
            (building) =>
                building.name.toLowerCase().includes(normalized) ||
                building.abbr?.toLowerCase().includes(normalized)
        )
        .sort((a, b) => a.name.toLowerCase().indexOf(normalized) - b.name.toLowerCase().indexOf(normalized))
        .slice(0, MAX_SUGGESTIONS)
        .map((building) => building.name);
}

type AutocompleteFieldProps = {
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
    onSelect: (value: string) => void;
};

function AutocompleteField({ placeholder, value, onChange, onSelect }: AutocompleteFieldProps) {
    const [isOpen, setIsOpen] = useState(false);
    const suggestions = isOpen ? suggestionsFor(value) : [];

    return (
        <div className="search-field">
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(event) => {
                    onChange(event.target.value);
                    setIsOpen(true);
                }}
                onFocus={() => setIsOpen(true)}
                onBlur={() => setIsOpen(false)}
            />

            {suggestions.length > 0 && (
                <ul className="suggestions">
                    {suggestions.map((name) => (
                        <li
                            key={name}
                            // onMouseDown fires before the input's onBlur, so the
                            // click registers before the list disappears.
                            onMouseDown={(event) => {
                                event.preventDefault();
                                onSelect(name);
                                setIsOpen(false);
                            }}
                        >
                            {name}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

function SearchBar({ onSearch }: SearchBarProps) {

    const [from, setFrom] = useState("");
    const [destination, setDestination] = useState("");

    return (
        <div className="search-container">

            <AutocompleteField
                placeholder="Starting point (default: campus center)"
                value={from}
                onChange={setFrom}
                onSelect={(name) => {
                    setFrom(name);
                    onSearch(name, destination);
                }}
            />

            <div className="search-row">
                <AutocompleteField
                    placeholder="Where do you want to go?"
                    value={destination}
                    onChange={setDestination}
                    onSelect={(name) => {
                        setDestination(name);
                        onSearch(from, name);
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
