import { Way } from "../graph/Way"


export async function searchBuildings(buildings: Map<Name, Way>, query: string): void
{

	const results: Map<Name, Way> = new Map<Name, Way>();

	const searchQuery: string = query.toLowerCase().trim();

	if (!searchQuery)
	{
		return results;
	}

	for (const [name, way] of buildings)
	{
		if (name.toLowerCase().includes(searchQuery))
		{
			results.set(name, way);
		}
	}

	return results;

}
