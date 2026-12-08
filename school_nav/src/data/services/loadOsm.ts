// Load from webserver OSM file



async function loadOsm(): Promise<string>
{
	const response = await fetch("/map.osm"); // Fetch file OSM file from server root = public => /map.osm
	const xmlText = await response.text();	  // Proper fetch now change to string(text)

			
	if (!response.ok)
	{
		throw new Error("Failed to Read XML doc");
	}

	return xmlText;	// Return xmlDoc
}


export default loadOsm;
