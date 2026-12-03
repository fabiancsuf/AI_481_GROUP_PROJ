import { useState } from "react";
import CampusScene from "./components/CampusScene";
import SearchBar from "./components/SearchBar";
import LocationLegend from "./components/LocationLegend";
import { buildings } from "./data/buildings";
import { QUAD_POSITION } from "./data/walkways";
import { findGridRoute } from "./lib/gridPathfinding";

function findBuilding(query: string) {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
        return undefined;
    }
    return buildings.find((building) => building.name.toLowerCase() === normalized);
}

function App() {

    const [fromQuery, setFromQuery] = useState("");
    const [destinationQuery, setDestinationQuery] = useState("");
    const [hasSearched, setHasSearched] = useState(false);

    function handleSearch(from: string, destination: string) {
        setFromQuery(from);
        setDestinationQuery(destination);
        setHasSearched(true);
    }

    const matchedBuilding = hasSearched ? findBuilding(destinationQuery) : undefined;
    const startBuilding = hasSearched ? findBuilding(fromQuery) : undefined;
    const startNotFound = hasSearched && fromQuery.trim() !== "" && !startBuilding;
    const startPosition = startBuilding?.position ?? QUAD_POSITION;

    const route = matchedBuilding
        ? findGridRoute(startPosition, matchedBuilding.position)
        : null;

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

                {hasSearched && (
                    matchedBuilding ? (
                        <div>
                            <strong>{matchedBuilding.name}</strong>
                            {startNotFound && (
                                <div>
                                    Starting point "{fromQuery}" not found — routing from the campus
                                    center instead.
                                </div>
                            )}
                            {route ? (
                                <div>
                                    Route found: ~{Math.round(route.distanceFeet)} ft{" "}
                                    {startBuilding ? `from ${startBuilding.name}.` : "from the campus center."}
                                </div>
                            ) : (
                                <div>No walkable route found.</div>
                            )}
                        </div>
                    ) : (
                        <div>No building named "{destinationQuery}" was found</div>
                    )
                )}
            </div>

            <div style={{
                position: "absolute",
                top: 20,
                right: 20,
                zIndex: 1
            }}>
                <LocationLegend />
            </div>

            <CampusScene
                selectedBuildingId={matchedBuilding?.id}
                startBuildingId={startBuilding?.id}
                routePositions={route?.points ?? []}
                startPosition={startPosition}
            />

        </div>
    );

}

export default App;
