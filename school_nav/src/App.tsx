import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Campus from "./components/Campus"
import graphBuilder from "./data/utils/graph/graphBuilder"


function App() {

	{/* Build Graph from OSM Data */}
	{graphBuilder()}
	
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
		
		</Canvas>
		
		
    );

    
}

export default App;
