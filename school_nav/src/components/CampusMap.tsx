
// CSS_IMPORTS ===
import "../components_css/CampusMap.css"

// ===============
import { useEffect, useRef } from "react";

import {
    Map as MapLibreMap,
    setWorkerUrl
} from "maplibre-gl";

import workerUrl from
    "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";

import "maplibre-gl/dist/maplibre-gl.css";

// Configure MapLibre's background worker for Vite.
setWorkerUrl(workerUrl);

function CampusMap() {

    // A reference to the HTML element that will contain our map.
    const mapContainer = useRef<HTMLDivElement | null>(null);

    useEffect(() => {

        if (!mapContainer.current) return;

        // Create the map.
        const map = new MapLibreMap({
            container: mapContainer.current,

            style: "https://tiles.openfreemap.org/styles/liberty",

            // Approximate CSUF campus center.
            center: [-117.8854, 33.8823],

            zoom: 16,
            pitch: 60,
            bearing: -20
        });

        // Add 3D building geometry once the map loads.
        map.on("load", () => {

            map.addSource("campus-buildings", {
                type: "vector",
                url: "https://tiles.openfreemap.org/planet"
            });

            const firstSymbolLayer = map.getStyle().layers
                .find(layer => layer.type === "symbol")?.id;

            map.addLayer({
                id: "3d-buildings",
                source: "campus-buildings",
                "source-layer": "building",
                type: "fill-extrusion",
                minzoom: 14,

                filter: ["!=", ["get", "hide_3d"], true],

                paint: {
                    "fill-extrusion-color": "#a9b6c5",

                    "fill-extrusion-height": [
                        "coalesce",
                        ["get", "render_height"],
                        8
                    ],

                    "fill-extrusion-base": [
                        "coalesce",
                        ["get", "render_min_height"],
                        0
                    ],

                    "fill-extrusion-opacity": 0.9
                }
            }, firstSymbolLayer);
        });

        // Clean up the map when the component is removed.
        return () => map.remove();

    }, []);

    return (
        <div
            ref={mapContainer}
            className="campus-map"
        />
    );
}

export default CampusMap;
