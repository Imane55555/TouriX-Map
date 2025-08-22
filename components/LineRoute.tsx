import { LineLayer, ShapeSource } from "@rnmapbox/maps";
import { Position } from "@rnmapbox/maps/lib/typescript/src/types/Position";

export default function LineRoute({coordinates, id='routeSource'}: 
  {coordinates: Position[],
  id?: string;
  }) {
    return(
               <ShapeSource
            id={id}

            shape={{
              properties: {},
              type: 'Feature',
              geometry: {
                type: 'LineString',
                coordinates,
              },
            }}>
            <LineLayer
              id="exampleLineLayer"
              style={{
                lineColor: '#3fa1daff',
                lineCap: 'round',
                lineJoin: 'round',
                lineWidth: 7,
              }}
            />
          </ShapeSource>
    )
}