import { Marker } from '../app/types';
import { View, Text, Pressable } from 'react-native';
import DraggableMarker from './DraggableMarker';
import { useState } from 'react';


const STAGE_WIDTH = 300;
const STAGE_HEIGHT = 300;

const initialMarkers: Marker[] = [
    {id: 1, formationID: 1, label: 1, x: 0.5, y: 0.5, isAbsent: false},
    {id: 2, formationID: 1, label: 2, x: 0.25, y: 0.75, isAbsent: false},
    {id: 3, formationID: 1, label: 3, x: 0.75, y: 0.75, isAbsent: false},
];


export default function Stage() {
    const [markers, setMarkers] = useState<Marker[]>(initialMarkers);
    
    const addMarker = () => {

    const highestId = Math.max(0, ...markers.map((m) => m.id));
    const highestLabel = Math.max(0, ...markers.map((m) => m.label));

    const newMarker: Marker = {
        id: highestId + 1,          
        formationID: 1,
        label: highestLabel + 1,      
        x: 0.5,
        y: 0.5,
        isAbsent: false,
    };
    setMarkers([...markers, newMarker]);

};
    return (
        <View>
        <View style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT, backgroundColor: 'gray' }}>
            {/* Circle design */}
            {markers.map((m) => (
                (<DraggableMarker marker={m} stageWidth={STAGE_WIDTH} stageHeight={STAGE_HEIGHT} key={m.id}/>)
            ))}
         </View>
         <Pressable onPress={addMarker} style={{ backgroundColor: 'lightblue', padding: 12, borderRadius: 8 }}>
             <Text style={{ color: 'white' }}>Add marker</Text>
        </Pressable>
        </View>
    );
}