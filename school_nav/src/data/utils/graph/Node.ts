// Node Class

type Name = string;

export class Node
{

	m_id: Name;
	m_lat: number;
	m_lon: number;
	m_connections: Map<Name, number>;
	
	constructor(id: Name, lat: number, lon: number, connections: Map<Name, number>)
	{
		this.m_id = id;
		this.m_lat = lat;
		this.m_lon = lon;
		this.m_connections = new Map<Name, number>();
	}

	getId(): Name
	{
		return this.m_id;
	}

	getLat(): number
	{
		return this.m_lat;
	}

	getLon(): number
	{
		return this.m_lon;
	}

	getCoords(): number[]
	{
		return [this.getLat(), this.getLon()];
	}

	content(): void
	{
		console.log(`
			id: ${this.getId()}\n
			lat: ${this.getLat()}\n
			lon: ${this.getLon()}\n`);
	}

	addConnection(node: Node, weight: number): void
	{
		this.m_connections.set(node.getId(), weight);
	}
	
	getConnections(): Map<Name, number>
	{
		return this.m_connections;
	}
}


export function osmGetNodes(nodes_temp: any): Map<Name, Node>
{

	const nodes: Map<Name, Node> = new Map<Name, Node>;
	
	let node_id: Name | null;
	let node_lat: number| null;
	let node_lon: number| null;
	let cur_node: any;

	
	
	for( let i = 0; i < nodes_temp.length; ++i )
	{

		cur_node = nodes_temp[i];
		node_id = cur_node.getAttribute("id");	
		node_lat = cur_node.getAttribute("lat");
		node_lon = cur_node.getAttribute("lon");

		// Does not contain all valid attributes to become a node
		if (!node_id || !node_lat || !node_lon)
		{
			continue;
		}

		const node: Node = new Node(node_id, node_lat, node_lon, new Set<Node>());
		
		nodes.set(node_id, node);
		//console.log(node_id);

	}


	return nodes;
	
}

