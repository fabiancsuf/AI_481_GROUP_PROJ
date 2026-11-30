import { useState } from "react";

import SearchBar from "./components/SearchBar";
import CampusMap from "./components/CampusMap";

function App() {

    const [destination, setDestination] = useState<string>("");

    function handleSearch(destination: string): void {
        console.log("Searching for:", destination);
    }

    return (
        <div>
            <h1>CSUF Navigation</h1>

            <SearchBar onSearch={handleSearch} />

            <p>Destination: {destination}</p>

            <CampusMap />
        </div>
    );
}

export default App;
