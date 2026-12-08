

type Name = string;


function findBuildings(ways: Map<Name, Way>): 
{

	const buildings: Map<Name, Way> = new Map<Name, Way>;	// Map allowing you to enter Building Names providing the buildings way
	
	for (const [i_key, i_value] of ways)
	{
		// Key way)id
		// value way

		const cur_way: Way = i_value;

		// check if contains building tag
		const cur_way_tags = cur_way.getTags();
		
		for (const[j_key, j_value] of cur_way_tags)
		{
			if (j_key == "building")
			{
				buildings.set(i_key, i_value);
			}
		}
	}

	return buildings;
	
}
