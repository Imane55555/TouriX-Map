import { View } from "react-native";
import Mapbox, { Camera, LocationPuck, MapView } from '@rnmapbox/maps';
import { useJourney } from '~/providers/JourneyProvider';
import { visitPartner } from "~/providers/TokenProvider";
import LineRoute from "./LineRoute";
import PartnerMarkers from "./PartnerMarkers";
import SelectedSpotSheet from "./SelectedSpotSheet";
import ActiveJourneySheet from "./ActiveJourneySheet";

Mapbox.setAccessToken(process.env.EXPO_PUBLIC_MAPBOX_KEY || '');

export default function Map() {
  const { directionCoordinates } = visitPartner();
  const { journey, journeyRoute } = useJourney();

  return (
    <View style={{ flex: 1 }}>
      <MapView styleURL="mapbox://styles/mapbox/streets-v12" style={{ flex: 1 }}>
        <Camera followZoomLevel={12} followUserLocation />
        <LocationPuck puckBearingEnabled puckBearing="heading" pulsing={{ isEnabled: true }} />

        {journey && journeyRoute && journeyRoute.length > 0 && (
          <LineRoute id='journeyRoute' coordinates={journeyRoute} />
        )}

        {!journey && directionCoordinates && (
          <LineRoute id='partnerRoute' coordinates={directionCoordinates} />
        )}

        {!journey && <PartnerMarkers />}
      </MapView>

      {journey ? <ActiveJourneySheet /> : <SelectedSpotSheet />}
    </View>
  );
}