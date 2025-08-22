import { createContext, PropsWithChildren, use, useContext, useEffect, useState } from "react";
import { Alert } from "react-native";
import * as Location from 'expo-location';
import { useAuth } from "./AuthProvider";
import { supabase } from "~/lib/supabase";
import { fetchDirectionsBasedOnCoords } from "~/services/directions";


const JourneyContext = createContext({});
export default function JourneyProvider({ children }: PropsWithChildren) {
  const [journey, setJourney] = useState();
  const [journeyRoute, setJourneyRoute] = useState([]);
  const { userId } = useAuth();
  const { session } = useAuth();

  useEffect(() => {
    const fetchActiveJourney = async () => {
      if (!userId) return;

      try {
        const { data, error } = await supabase
          .from('journeys')
          .select('*')
          .eq('user_id', userId)
          .is('finished_at', null)
          .limit(1)
          .single(); 

        if (error) throw error;

        console.log('Active Journey', data);
        setJourney(data || null); 
      } catch (error) {
        console.error('Error fetching active journey:', error);
        setJourney(undefined); 
      }
    };

    fetchActiveJourney();
  }, [userId]); 
 
  useEffect(() => {
    let subscription: Location.LocationSubscription | undefined;

    const watchLocation = async () => {
      subscription = await Location.watchPositionAsync({ distanceInterval: 10 }, 
        (newLocation) => {
        console.log('New location:', newLocation);

        setJourneyRoute(currRoute => ([...currRoute, [newLocation.coords.longitude, newLocation.coords.latitude]]));
      });
    };

    if (journey) {
      watchLocation();
    }

    return () => {
      subscription?.remove();
    };
  }, [journey]);

  const startJourney = async (partnerId: number) => {
    if (journey) {
      Alert.alert('You already have an active journey.');
      return;
    }
    try {
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");


      const { data, error } = await supabase
        .from('journeys')
        .insert([{
          user_id: user.id,
          partner_id: partnerId
        }])
        .select(); 

      if (error) throw error;

      //   Alert.alert('Success', 'Journey started!');
      setJourney(data[0]); // Access the first element of the returned array
    } catch (error) {
      Alert.alert('Error', error.message);
      console.error('Journey error:', error);
    }
  };

  const finishJourney = async () => {
    if (!journey) {

      return;
    }

    const actualRoute = await fetchDirectionsBasedOnCoords(journeyRoute);
    console.log('Actual Route', actualRoute);
    const journeyRouteCoords = actualRoute.matchings[0].geometry.coordinates;
    const journeyRouteDuration = actualRoute.matchings[0].duration;
    const journeyRouteDistance = actualRoute.matchings[0].distance;
    setJourneyRoute(actualRoute.matchings[0].geometry.coordinates);

    const { data, error } = await supabase.from('journeys')
      .update({ finished_at: new Date(),
        routeDuration:journeyRouteDuration,
        routeDistance: journeyRouteDistance,
        routeCoords: journeyRouteCoords })
      .eq('id', journey.id);


    if (error) {
      Alert.alert('Error finishing journey');

      return;
    }
    else {
      setJourney(undefined);
    }
  };


  console.log('Current Journey', journey);
  return (<JourneyContext.Provider value={{ startJourney, finishJourney, journey, journeyRoute }} >{children}</JourneyContext.Provider>);
}
export const useJourney = () => useContext(JourneyContext);

