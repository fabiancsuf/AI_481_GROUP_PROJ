import { Tag } from "./Tag"
import { Node } from "./Node"

type Name = string;

export class Way
{

	m_id: Name;
	m_nodes: Map<Name, Node>
	m_tags: Map<Name, Tag>

	constructor(id: Name, nodes: Map<Name, Node>, tags: Map<Name, Tag>)
	{
		this.m_id = id;
		this.m_nodes = nodes;
		this.m_tags = tags;
	}


	getId(): Name
	{
		return this.m_id;
	}

	getNodes(): Map<Name, Node>
	{
		return this.m_nodes;
	}

	getNode(name: Name): Node | undefined
	{
		return this.m_nodes.get(name);
	}

	getTags(): Map<Name, Node>
	{
		return this.m_tags;
	}	

	getTag(name: Name): Tag | undefined
	{
		return this.m_tags.get(name);
	}

	setNode(node: Node): void
	{
		this.m_nodes.set(node.getId(), node);
	}

	setTag(tag: Tag): void
	{
		this.m_tags.set(tag.getKey(), tag);
	}

	
}


export function osmGetWays(temp_ways: any, nodes: Map<Name, Node>): Map<Name, Way>
{

	const ways: Map<Name, Way> = new Map<Name, Way>;  // Map to allow you to enter names of way
	
	for (let i = 0; i < temp_ways.length; ++i)
	{
		let way_id: Name | undefined = undefined; // Used
		let way_tags: Map<Name, Tag> | undefined  = new Map<Name, Tag>; // Done
		let temp_way_tags: any = undefined; // Used
		let way_nodes: Map<Name, Node> | undefined = new Map<Name, Node>; // Done
		let temp_way_nodes: any | undefined = undefined; // Used
		
		const cur_way: any = temp_ways[i];

		way_id = cur_way.getAttribute("id");

		if (!way_id)
		{
			continue;
		}


		// Setting Tags
	
		temp_way_tags = cur_way.getElementsByTagName("tag");

		if (!temp_way_tags)
		{
			continue;
		}
	
		for (let j = 0; j < temp_way_tags.length; ++j)
		{
			
			const cur_tag: any = temp_way_tags[j];
			const tag_key: string = cur_tag.getAttribute("k");
			const tag_value: string = cur_tag.getAttribute("v");

			if (!tag_key || !tag_value)
			{
				continue; // Invalid Tag
			}

			const temp_tag = new Tag(tag_key, tag_value);
			way_tags.set(tag_key, temp_tag);
			
		
		}

		// Setting Nodes

		temp_way_nodes = cur_way.getElementsByTagName("nd");
	
		for (let j = 0; j < temp_way_nodes.length; ++j)
		{
			const cur_nd: any = temp_way_nodes[j];
		
			const nd_key: string = cur_nd.getAttribute("ref"); // reference ID

			const temp_node: Node | undefined = nodes.get(nd_key);

			if (!temp_node) // if node does not exist
			{
				continue;
			}
			
			way_nodes.set(nd_key, temp_node); // Setting Node
			
		}	

		console.log(way_nodes);
		ways.set(way_id, new Way(way_id, way_nodes, way_tags));
	}

	return ways;
	
}
