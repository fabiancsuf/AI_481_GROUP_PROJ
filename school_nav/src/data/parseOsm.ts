import loadOsm from "./services/loadOsm.ts"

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

async function parseOsm(): Promise<Document>
{

	try
	{
		const xmlText = await loadOsm();
		
		const parser = new DOMParser(); // dom parser object

		
		// parse and save xml document
		const xmlDoc = parser.parseFromString(xmlText, "application/xml"); // String -> DOM-Object

		if (xmlDoc.querySelector("parsererror"))
		{
			throw new Error("INVALID XML DOC");
		}

		return xmlDoc; // xml document object
	}
	catch (error)
	{
		console.error("OSM parser Failed", error);
		throw error;
	}
}


export default parseOsm;
