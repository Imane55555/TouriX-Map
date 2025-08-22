import { createContext, PropsWithChildren, useContext, useEffect, useState } from "react";
import { Alert } from "react-native";
import * as Location from 'expo-location'; // Import the Location library
import { getDirections } from '~/services/directions';
import { supabase } from "~/lib/supabase";

const TokenContext = createContext({});

export default function TokenProvider({ children }: PropsWithChildren) {
    const [nearbyPartners, setNearbyPartners] = useState([]);
    const [selectedPartner, setSelectedPartner] = useState();
    const [direction, setDirection] = useState();
    const [isNearby, setIsNearby] = useState(false);

    useEffect(() => {
        const fetchDirections = async () => {
            const myLocation = await Location.getCurrentPositionAsync();
            console.log('myLocation', myLocation);
            const newDirection = await getDirections([myLocation.coords.longitude, myLocation.coords.latitude], [selectedPartner.lng, selectedPartner.lat]);
            setDirection(newDirection);
        }
        if (selectedPartner) {
            fetchDirections();
        } else {
            setDirection(null);
        }
    }, [selectedPartner]);

    useEffect(() => {
        const fetchpartners = async () => {
            // Request permissions and get the user's current location
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert('Permission to access location was denied');
                return;
            }

            let myLocation = await Location.getCurrentPositionAsync({});

         
            const { error, data } = await supabase.rpc('nearby_partners', {
                lat: myLocation.coords.latitude,
                long: myLocation.coords.longitude,
            });

            if (error) {
                console.error(error); 
                Alert.alert('Failed to fetch nearby partners');
            } else {
                console.log(JSON.stringify(data, null, 2));
                setNearbyPartners(data); 
            }
        };
        fetchpartners();
    }, []);

    console.log('selected TokenProvider (partner)', selectedPartner);

    return <TokenContext.Provider
        value={{
            selectedPartner,
            setSelectedPartner,
            direction,
            directionCoordinates: direction?.routes?.[0]?.geometry?.coordinates,
            duration: direction?.routes?.[0]?.duration,
            distance: direction?.routes?.[0]?.distance,
            isNearby,
        }}>
        {children}
    </TokenContext.Provider>;

}
export const visitPartner = () => useContext(TokenContext);