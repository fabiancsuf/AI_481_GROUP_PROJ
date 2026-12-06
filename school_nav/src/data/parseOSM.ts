
/*
Notes:

	async: function can run tasks independently of main thread
	fetch: Make http request back to origin web server
		* Returns a promise
		Promise: Represents eventual result of an async func
			* States:
				* Pending: Operation not finsihed
				* Fufilled: Finsihed
				* Rejected: Operation failed
	await: pauses current funciton until promise fuffilled

*/

async function parseOSM()
{

	try
	{
		const response = await fetch("/map.osm"); // Fetch XML file
		
		const xmlText = await response.text(); // think reponse was prmise then reposne assigned to repsonse of prmise, then that is getting.text()
											// Ex:
											/*
												const bob = await fetch(...); fetch returns a promise and await waits for result
												// then it's assigned to bob.
											*/
		if (!reponse.ok || !data.ok)
		{
			throw new Error("Failed to read XML doc")
		}
		
	}
	catch (error)
	{
		console.error(error);
	}

	const parser = new DOMparser(); // dom parser object

	
	// parse and save xml document
	const xmlDoc = parser.parseFromString(xmlText, "application/xml");

	if (xmlDoc.querySelector("parsererror"))
	{
		throw new Error("INVALID XML DOC");
	}

	return xmlDoc; // xml document object
	
}


export as default parseOSM;
