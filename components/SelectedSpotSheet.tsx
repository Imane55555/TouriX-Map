import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { useEffect, useRef } from "react";
import { Alert, Image, Text, View } from "react-native";
import { visitPartner } from "~/providers/TokenProvider";
import poiPic from '../assets/bluepin.png';
import coinPic from '../assets/star.png';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Button } from "./Button";
import Entypo from '@expo/vector-icons/Entypo';
import star from '../assets/rating.png';
import { supabase } from "~/lib/supabase";
import { useAuth } from "~/providers/AuthProvider";
import { useJourney } from "~/providers/JourneyProvider";


export default function SelectedSpotSheet() {
    const { selectedPartner, duration, distance, isNearby, clearSelectedPartner } = visitPartner();
    const bottomSheetRef = useRef<BottomSheet>(null);
    const { startJourney, journey } = useJourney(); // Add journey to destructuring
    const { userId } = useAuth();

    useEffect(() => {
        // Close if no partner selected OR if a journey is active
        if (!selectedPartner || journey) {
            bottomSheetRef.current?.close();
        } else {
            bottomSheetRef.current?.expand();
        }
    }, [selectedPartner, journey]); // Add journey as dependency

    const handleStartJourney = async () => {
        try {
            await startJourney(selectedPartner.id);
            clearSelectedPartner(); // Clear the selected partner
        } catch (error) {
            Alert.alert("Error", "Failed to start journey");
        }
    };
    return (

        <BottomSheet ref={bottomSheetRef} index={-1}
            snapPoints={[300]}
            enableDynamicSizing
            enablePanDownToClose
            backgroundStyle={{ backgroundColor: '#fff' }}>
            <BottomSheetView style={{ flex: 1, padding: 10, gap: 20 }}>
                {/* Upper Part*/}
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ flexDirection: 'column' }}>
                        <Image source={{ uri: selectedPartner?.imageUrl }} style={{ width: 90, height: 90, marginLeft: 10, borderRadius: 12 }} />
                        <View style={{ marginLeft: 20, flexDirection: 'row', }}>
                            <Image source={coinPic} style={{ width: 20, height: 20, marginLeft: 10, marginTop: 5 }} />
                            <Text style={{ fontSize: 12, marginLeft: 5, fontWeight: 'bold', color: 'grey', fontStyle: 'italic', marginTop: 8 }}>10 </Text>
                        </View>
                    </View>
                    <View style={{ flex: 1, gap: 3 }}>
                        <Text style={{ marginLeft: 10, fontWeight: 'bold', color: 'blue' }}>{selectedPartner?.name}</Text>
                        <Text style={{ flex: 1, fontSize: 12, marginLeft: 10, marginTop: 4, }}>{selectedPartner?.address}</Text>
                        <View flexDirection='row' style={{}}>

                            <Image source={star} style={{ width: 15, height: 15, marginLeft: 10, marginTop: -55 }} />
                            <Text style={{ marginTop: -55, marginLeft: 5 }} >{selectedPartner?.rating}</Text>
                        </View>
                    </View>

                    <Text style={{ marginLeft: 20 }}></Text>

                    <View style={{ marginLeft: 0, marginTop: -45, paddingRight: 5, marginRight: 10 }}>

                        <MaterialIcons name="alt-route" size={20} color="black" />
                        <Text style={{ marginTop: 5, fontSize: 14, marginLeft: 3, fontWeight: 'bold', color: 'grey' }}>{(distance / 1000).toFixed(1)}km</Text>
                    </View>
                    <View style={{ marginLeft: 10, marginTop: -45, paddingRight: 5 }}>
                        <Entypo name="time-slot" size={17} color="black" style={{ marginLeft: 10 }} />
                        <Text style={{ marginTop: 5, fontSize: 14, marginLeft: 3, fontWeight: 'bold', color: 'grey' }}>{(duration / 60).toFixed(0)}min</Text>
                    </View>

                </View>
                {/* Bottom Part*/}
                <View>
                    <Button style={{ marginTop: 5, width: 200, height: 60, marginLeft: 90 }} onPress={()=>startJourney(selectedPartner.id)} title='Start journey' />
                </View>
            </BottomSheetView>
        </BottomSheet>
    )
}