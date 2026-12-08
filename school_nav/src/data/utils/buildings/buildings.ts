import { Way } from "../graph/Way"

type Name = string;


export function findBuildings(ways: Map<Name, Way>): Map<Name, Way>
{

	const buildings: Map<Name, Way> = new Map<Name, Way>();
	
	
	for (const [i_key, i_value] of ways)
	{
		let f_building: boolean = false;
		let f_name: boolean = false;
		
		const cur_way: Way = i_value;

		// check if contains building tag
		const cur_way_tags = cur_way.getTags();
		
		for (const[j_key, j_value] of cur_way_tags)
		{
			if (j_key == "building")
			{
				f_building = true;
			}
			else if (j_key == "name")
			{
				f_name = true;
			}

			if (f_building && f_name)
			{
				buildings.set(j_value.getValue(), cur_way);
				break;
			}
		}
		
	}

	console.log("Buildings: ", buildings);
	return buildings;
	
}
