import { useState } from "react";
import CampusScene from "./components/CampusScene";
import SearchBar from "./components/SearchBar";

function App() {

    const [searchResult, setSearchResult] = useState("");

    function handleSearch(destination: string) {
        setSearchResult(destination);
    }

    return (
        <div style={{
            width: "100vw",
            height: "100vh"
        }}>

            <div style={{
                position: "absolute",
                top: 20,
                left: 20,
                zIndex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 10
            }}>
                <SearchBar onSearch={handleSearch} />

                {searchResult && (
                    <div>Searched for: {searchResult}</div>
                )}
            </div>

            <CampusScene />

        </div>
    );

}

export default App;
