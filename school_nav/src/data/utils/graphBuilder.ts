import parseOsm from "./parseOsm"

// Node Class
class Node
{
	m_id: number;
	m_lat: number;
	m_lon: number;
	m_connections: Set<Node>;
	
	constructor(id: number, lat: number, lon: number, connections: Set<Node>)
	{
		this.m_id = id;s
		this.m_lat = lat;
		this.m_lon = lon;
		this.m_connections = new Set<Node>;
	}


	function getLat(): number
	{
		return this.m_lat;
	}

	function getLon(): number
	{
		return this.m_lon;
	}

	function getCoords(): number[]
	{
		return [getLat(), getLon()];
	}

	function content(): void
	{
		console.log('
			id: ${getId()}\n
			lat: ${getLat()}\n
			lon: ${getLon()}\n');
	}
}



class Tag
{	
	m_name: string;
	m_building: string;

	function getName(): string
	{
		return this.m_name;
	}

	function getBuilding(): string
	{
		return this.m_building;
	}

	function getConnections(): Set<Node>
	{
		return this.m_connections;
	}
	
}

class Way
{
	m_id: number;
	m_nodes: Node[];
	m_tags: Tag[];

	constructor(id: number, nodes: Node[], tags: Tag[])
	{
		this.m_id = id;
		this.m_nodes = nodes;
		this.m_tags = tags;
	}

	function getId(): number
	{
		return this.m_id;
	}

	function getNodes(): Node[]
	{
		this.m_nodes;
	}

	function getTags(): Tag[]
	{
		return this.m_tags;
	}	
}


/*

XML document Navigation:


// Connecting Nodes

//Node:
	* Single map location
	* Attributes:
		* ID: Unique attribute
		* Lattitude
		* Longitude
// Ways:
	* Specfic routes
		
	
// Connection:
	* Way's contain nodes
	* if NODE in way is same as NODE in otherway:
		
*/




function graphBuilder()
{

	type Name = string

	const nodes: Map<string, Node> = new Map<string, Node>; // Map alloing you to access nodes ID's
	const Ways: Map<Name, Node[]> = new Map<Name, Node[]>;  // Map to allow you to enter names of way
	const Buildings: Map<Name, Way> = new Map<Name, Way>;	// Map allowing you to enter Building Names providing the buildings way
	const walk_graph: Node[] = [];


	// Put all Nodes into Node Map



	
	
	




	
}


export default graphBuilder; 
