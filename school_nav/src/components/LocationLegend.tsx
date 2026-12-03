import { buildings } from "../data/buildings";
import "../components_css/LocationLegend.css";

// A reference list of every mapped building and its official campus-map
// abbreviation (where it has one), so the abbreviation labels floating
// over the buildings are always decodable.
function LocationLegend() {
    const sorted = [...buildings].sort((a, b) => a.name.localeCompare(b.name));

    return (
        <div className="location-legend">
            <h3>Campus Locations</h3>
            <ul>
                {sorted.map((building) => (
                    <li key={building.id}>
                        {building.abbr && <span className="abbr">{building.abbr}</span>}
                        <span className="name">{building.name}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default LocationLegend;
