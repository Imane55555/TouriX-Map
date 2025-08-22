import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { useEffect, useRef } from 'react';
import { Text } from 'react-native';

import { Button } from './Button';

import { useJourney } from '~/providers/JourneyProvider';

export default function ActiveJourneySheet() {
  const { journey, finishJourney } = useJourney();
  const bottomSheetRef = useRef<BottomSheet>(null);

  useEffect(() => {
    if (journey) {
      bottomSheetRef.current?.expand();
    } else {
      bottomSheetRef.current?.close();
    }
  }, [journey]);

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={-1}
      snapPoints={[200]}
      enablePanDownToClose
      backgroundStyle={{ backgroundColor: '#414442' }}>
      {journey && (
        <BottomSheetView style={{ flex: 1, padding: 10, gap: 20 }}>
          <Text>Journey in progress</Text>
          <Button title="Finish journey" onPress={() => finishJourney()} />
        </BottomSheetView>
      )}
    </BottomSheet>
  );
}