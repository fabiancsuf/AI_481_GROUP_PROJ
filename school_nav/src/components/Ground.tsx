
import * as THREE from "three"

function Ground()
{

	return (

		<mesh
			rotation={[-Math.PI/2, 0, 0]}
			position={[0,0,0]}
		>

			<planeGeometry args={[200,200]} />
			<meshStandardMaterial 
				color="green" 
				side={THREE.DoubleSide}/>

		</mesh>
	);
	
}

export default Ground;
