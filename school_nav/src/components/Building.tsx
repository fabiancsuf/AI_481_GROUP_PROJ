interface BuildingProps
{

	position: [number, number, number];
	width: number;
	height: number;
	depth: number;
	color: string;
		
}


function Building ({
	position,
	width,
	height,
	depth,
	color	
}: BuildingProps) {
	return (	
		<mesh position={position}>
			<boxGeometry
				args={[width, height, depth]}
			/>
			<meshStandardMaterial color = {color} />
		</mesh>
	);	
}

export default Building;
