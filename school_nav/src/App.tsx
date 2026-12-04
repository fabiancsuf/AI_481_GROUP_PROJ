import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Campus from "./components/Campus"


function App() {

    return (
	
		<Canvas
			camera ={{
						position: [30,30,30],
						fov: 50
					 }}
		>

			<ambientLight intensity={0.8} />

			<directionalLight
			position = {[20, 30, 10]}
			intensity={2}
			/>

			<OrbitControls /> 

			<Campus /> 
		
		</Canvas>
		
		
    );

    
}

export default App;
