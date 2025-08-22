import { CircleLayer, Images, ShapeSource, SymbolLayer } from "@rnmapbox/maps";
import { OnPressEvent } from "@rnmapbox/maps/lib/typescript/src/types/OnPressEvent";
import pin from '../assets/coins.png';
import partners from '../data/FesTokens.json';
import { featureCollection, point } from '@turf/turf';
import { visitPartner } from "~/providers/TokenProvider";


export default function PartnerMarkers() {
    const { setSelectedPartner } = visitPartner();
    const points = partners.map((partner) => point([partner.lng, partner.lat], { partner }));

    const onPointPress = async (event: OnPressEvent) => {

        // console.log(JSON.stringify(event,null,2));
        if (event.features[0].properties?.partner) {
            setSelectedPartner(event.features[0].properties.partner);
        }
    }

    return (

        <ShapeSource id="tokens" cluster shape={featureCollection(points)} onPress={onPointPress}>
            <SymbolLayer
                id="cluster-count"
                style={{
                    textField: ['get', 'point_count'],
                    textSize: 18,
                    textColor: '#061929ff',
                    textPitchAlignment: 'map'
                }} />
            <CircleLayer
                id="clusters"
                belowLayerID="cluster-count"
                filter={['has', 'point_count']}
                style={{
                    circlePitchAlignment: 'map',
                    circleRadius: 20,
                    circleColor: 'hsla(47, 88%, 52%, 0.91)',
                    circleOpacity: 1,
                    circleStrokeColor: 'white',
                    circleStrokeWidth: 2,

                }} />

            <SymbolLayer id="token-icons" filter={['!', ['has', 'point_count']]}
                style={{

                    iconImage: 'pin',
                    iconSize: 0.09,
                    iconAllowOverlap: true,
                    iconAnchor: 'bottom',

                }} />
            <Images images={{ pin }} />


        </ShapeSource>
    )
}