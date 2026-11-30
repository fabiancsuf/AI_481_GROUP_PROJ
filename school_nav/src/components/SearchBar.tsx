
import "../components_css/SearchBar.css"

type SearchBarProps = {
    onSearch: (destination: string) => void;
};

function SearchBar({ onSearch }: SearchBarProps) {

    let destination: string = "";

    return (
        <div className="search-container">

            <input
                type="text"
                placeholder="Where do you want to go?"
                onChange={(event) => {
                    destination = event.target.value;
                }}
            />

            <button onClick={() => onSearch(destination)}>
                Search
            </button>

        </div>
    );
}

export default SearchBar;
