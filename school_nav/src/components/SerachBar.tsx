type SearchBarProps = {    // Creating a type named SearchBarProps this prop wihtolds something named onSearch: with ropery of type function
    onSearch: (destination: string) => void;
};


function SearchBar({ onSearch }: SearchBarProps) {	// This receives a funciton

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
