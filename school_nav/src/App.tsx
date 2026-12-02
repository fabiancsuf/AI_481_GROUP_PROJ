import { useState } from "react";
import CampusScene from "./components/CampusScene";
import SearchBar from "./components/SearchBar";
import { buildings } from "./data/buildings";
import { START_NODE_ID } from "./data/walkways";
import { routingNodes } from "./lib/walkwayGraph";
import { findShortestPath } from "./lib/pathfinding";

const nodeById = new Map(routingNodes.map((node) => [node.id, node]));

function findBuilding(query: string) {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
        return undefined;
    }
    return buildings.find((building) => building.name.toLowerCase() === normalized);
}

function App() {

    const [searchedName, setSearchedName] = useState("");
    const [hasSearched, setHasSearched] = useState(false);

    function handleSearch(destination: string) {
        setSearchedName(destination);
        setHasSearched(true);
    }

    const matchedBuilding = hasSearched ? findBuilding(searchedName) : undefined;

    const routeNodeIds = matchedBuilding
        ? findShortestPath(START_NODE_ID, matchedBuilding.id)
        : null;

    const routePositions = (routeNodeIds ?? [])
        .map((id) => nodeById.get(id)?.position)
        .filter((position): position is [number, number] => position !== undefined);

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
                            <div>{matchedBuilding.description}</div>
                            {routeNodeIds && (
                                <div>Route found: {routeNodeIds.length - 1} leg(s) from your location.</div>
                            )}
                        </div>
                    ) : (
                        <div>No building named "{searchedName}" was found</div>
                    )
                )}
            </div>

            <CampusScene
                selectedBuildingId={matchedBuilding?.id}
                routePositions={routePositions}
            />

        </div>
    );

}

export default App;
