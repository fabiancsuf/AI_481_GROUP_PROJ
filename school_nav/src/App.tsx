import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Campus from "./components/Campus"
import { graphBuilder, CsufGraph } from "./data/utils/graph/graphBuilder"
import { searchBuildings } from "./data/utils/search/searchBuildings"
import SearchBar from "./components/search/SearchBar"


async function initialize()
{
	const csuf_graph: CsufGraph = await graphBuilder();
	return csuf_graph;
}


function App() {

	{/* Build Graph from OSM Data */}

	const csuf_graph = initialize();
	
	
	
    return (
	
		<Canvas style = {{width: '100vw', height: '100vh'}}
			camera = {{
						position: [30,30,30],
						fov: 50
					 }}
		>

			<ambientLight intensity={0.8} /> {/* Provides General lihgting across scened */}

			{/* Directional Lighting, used for light bouncing */}
			<directionalLight	
			position = {[20, 30, 10]}
			intensity={2}
			/>

			<OrbitControls /> {/* Provides Scene Movement */}

			
			<Campus /> 	{/* Campus Environment Component: 3D entry */}
			< SearchBar buildings={csuf_graph.getBuildings()} />
			
		</Canvas>
		
		
    );

    
}

export default App;
