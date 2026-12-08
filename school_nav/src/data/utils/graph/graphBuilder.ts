import parseOsm from "../../parseOsm"
import { Node, osmGetNodes } from "./Node"
import { Way, osmGetWays } from "./Way"
import { Tag } from "./Tag"
import { findBuildings } from "../buildings/buildings"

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
		

// Map Operations
		Adding Elements:
			* <name>.set(key, value)
		Retrieve:
			* <name>.get(key)
		Check:
			* <name>.has(key)
		Delete:
			* <name>.delet(key)
		Itterating Through Map:
			* for (const [key, value] of <name>)
			{
				console.log(key, value)
			}
*/


export class CsufGraph
{

	m_nodes: Map<Name, Node>;
	m_ways: Map<Name, Way>;
	m_buildings: Map<Name, Way>;

	constructor(nodes: Map<Name, Node>, ways: Map<Name, Way>, buildings: Map<Name, Way>)
	{
		this.m_nodes = nodes;
		this.m_ways = ways;
		this.m_buildings = buildings;
	}

	getNodes(): Map<Name, Node>
	{
		return this.m_nodes;
	}

	getWays(): Map<Name, Way>
	{
		return this.m_ways;
	}

	getBuildings(): Map<Name, Way>
	{
		return this.m_buildings;
	}


	
}



export async function graphBuilder(): Promise<CsufGraph>
{

	try
	{
	
		console.log("Enter: Graph Builder");

		let nodes: Map<Name, Node> | undefined = undefined; // Map allowing you to access nodes ID's // Done
		let  ways: Map<Name, Way> | undefined  = undefined;  // Map to allow you to enter names of way
		let buildings: Map<Name, Way> | undefined = undefined;

		// Put all Nodes into Node Map

		// Get XML Docuemnt
		
		const xmlDoc: Document = await parseOsm();
	
		const nodes_temp: any = xmlDoc.getElementsByTagName("node"); // Gets <node> tags

		// Create Node objects and assign to map
		nodes = osmGetNodes(nodes_temp);	// Done
		


		// Inserting Ways
		const  temp_ways: any = xmlDoc.getElementsByTagName("way"); // Get way tag // Used
		
		ways = osmGetWays(temp_ways, nodes);
		buildings = findBuildings(ways);


		// Create Graph

		for (const way of ways.values())
		{
			const wayNodes = Array.from(way.getNodes().values());

		
			for (let i = 0; i < wayNodes.length - 1; ++i)
			{

				const cur_node = wayNodes[i];
				const next_node = wayNodes[i + 1];

				// Distance Calculation

				const weight = calcDistance(cur_node, next_node);

				cur_node.addConnection(next_node, weight);
				next_node.addConnection(cur_node, weight);
				
			}
			
			console.log(way);
		
		
		}

		
		
		
		
		return new CsufGraph(nodes, ways, buildings);
	}
	catch(error)	
	{
		console.log("Parse-Error", error);
	}

}




export function calcDistance(cur_node: Node, next_node: Node): number
{

	// long: x
	// lat: y

	const x: number = next_node.getLon() - cur_node.getLon();
	const y: number = next_node.getLat() - cur_node.getLat();

	const distance: number = Math.sqrt((x ** 2) + (y ** 2));

	return distance;
	
}



export default graphBuilder; 
