


function Ground()
{

	return (

		<mesh
			rotation={[-Math.PI/2, 0, 0]}
			position={[0,0,0]}
		>

			<planeGeometry args={[200,200]} />
			<meshStandardMaterial color="green" />

		</mesh>
	);
	
}

export default Ground;
