import { Redirect, Stack } from 'expo-router';
import ActiveJourneySheet from '~/components/ActiveJourneySheet';
import Map from '~/components/Map';

import SelectedSpotSheet from '~/components/SelectedSpotSheet';


export default function Home() {

  //return <Redirect href="/auth" />;



  return (
    <>
      <Stack.Screen options={{ title: 'Home', headerShown: false }} />
    
      <Map />
    {/* <Button title="Sign out" onPress={()=>supabase.auth.signOut()}/>*/}  
      <SelectedSpotSheet />
      <ActiveJourneySheet/>
    </>
  );
}