import "../components_css/AStarExploreToggle.css";

type AStarExploreToggleProps = {
    active: boolean;
    onToggle: () => void;
};

const LEGEND_ITEMS: { label: string; color: string }[] = [
    { label: "Open set", color: "#3B82F6" },
    { label: "Closed set", color: "#EF4444" },
    { label: "Current node", color: "#EAB308" },
    { label: "Final path", color: "#22C55E" },
];

// Bottom-left toggle for the A* exploration overlay, plus its compact
// color legend -- shown only while the overlay is active, right above
// the button it belongs to.
function AStarExploreToggle({ active, onToggle }: AStarExploreToggleProps) {
    return (
        <div className="astar-toggle-container">
            {active && (
                <div className="astar-legend">
                    {LEGEND_ITEMS.map((item) => (
                        <div className="astar-legend-row" key={item.label}>
                            <span className="astar-legend-swatch" style={{ backgroundColor: item.color }} />
                            <span>{item.label}</span>
                        </div>
                    ))}
                </div>
            )}
            <button
                type="button"
                className={`astar-toggle-button${active ? " active" : ""}`}
                onClick={onToggle}
            >
                {active ? "Hide A* Exploration" : "Explore A*"}
            </button>
        </div>
    );
}

export default AStarExploreToggle;
