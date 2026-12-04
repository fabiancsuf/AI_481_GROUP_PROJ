{/*

React: Interface
Three.js: 3D-Graphcs engine(JS)
React Three Fiber: React <-> Three: Allows us to descirbe Three functions using React Components



<Canvas>:
	* Creates Three.js Scene
	* Creates a WebGL renderer
	* Sets up a Camera
	* Creates the rendering loop
	* Connects Scene to Browser Element


<Mesh>: Contains object
	* <Geometry>: Shape of object
	* <Material>: Gives color/ Texture to Mesh


Main Components to remeber:
	* Scene: Container for your world/ where rendering happens
	* Camera: User-Perspective of scene
		* Position: Where in scene local to center point (0,0,0)
		* Direction: Where camera is facing
		* Field of View: How much can the user see from the camera
		* Near and Far clipping: Render Distance 
		Note: X: Horizontal (left and right), Y: Vertical(up and down), Z: Depth (forward back)
	* Meshes:
		* Actual Objects in world
		* Geometry: Determines shape
		* Material: What does its surface produce
			* color
			* roughness
			* metalness
				
		Note: [Geometry Types]:
			* box
			* plane
			* Cylinder
			* Sphere 
			* cone
			* extrude

			Note:
			
	* Lighthing:
		* Helps amplify objects properties



*/}

import Ground from "./Ground"
import Building from "./Building"


function Campus()
{
	return (
		<group>
			<Ground />
			<Building 
				position={[0,5,0]}
				width={10}
				height={10}
				depth={10}
				color="grey"
			/>
		</group>
	);
}



export default Campus;
