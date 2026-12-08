import { useState } from "react";
import { Way } from "../../data/utils/graph/Way"
import { searchBuildings } from "../../data/utils/search/searchBuildings"
type Name = string;

interface SearchBarProps
{
	buildings: Map<Name, Way>;
}

export default function SearchBar({ buildings }: SearchBarProps)
{

	// Note: reloads after typing
	const [query, setQuery] = useState(""); // initally empty value


	// Search whenever we query

	const results = searchBuildings(buildings, query);

	return (
		<div>
			<input
				type="text"
				placeholder="Search Buildings..."
				value={query}
				onChange={(e)=> setQuery(e.target.value)}
			/>

			<div>
				{Array.from(results.entries()).map(([name, way]) => (
					<div key={name}>
						{name}
					</div>
				))}
			</div>
		</div>
	);
}
