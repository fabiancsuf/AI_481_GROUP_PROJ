// Load from webserver OSM file



async function loadOsm(): Promise<number>
{

	try
	{
		
		const response = await fetch("/map.osm"); // Fetch file OSM file from server
		const xmlText = await response.text();	  // Proper fetch now change to string(text)

				
		if (!response.ok || !data.ok)	// Check promise state
		{
			throw new Error("Failed to Read XML doc");
		}
	}
	catch(error)
	{
		console.error(error);
	}

	return xmlText;	// Return xmlDoc
}


default export loadOsm;
