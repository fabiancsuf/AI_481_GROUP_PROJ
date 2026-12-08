import { buildings } from "../data/buildings";
import "../components_css/LocationLegend.css";

// A reference list of every mapped building that has an official
// campus-map abbreviation, so the abbreviation labels floating over
// the buildings are always decodable.
function LocationLegend() {
    const sorted = buildings.filter((building) => building.abbr).sort((a, b) => a.name.localeCompare(b.name));

    return (
        <div className="location-legend">
            <h3>Campus Locations</h3>
            <ul>
                {sorted.map((building) => (
                    <li key={building.id}>
                        <span className="abbr">{building.abbr ?? ""}</span>
                        <span className="name">{building.name}</span>
                    </li>
    ))}
            </ul>
        </div>
    );
}

export default LocationLegend;
