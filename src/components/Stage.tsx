import {Marker} from '../app/types';
import {View, Text} from 'react-native';

const STAGE_WIDTH = 300;
const STAGE_HEIGHT = 300;
const MARKER_SIZE = 32;

const marker: Marker[] = [
    {id: 1, formationID: 1, label: 1, x: 0.5, y: 0.5, isAbsent: false},
    {id: 2, formationID: 1, label: 2, x: 0.25, y: 0.75, isAbsent: false},
    {id: 3, formationID: 1, label: 3, x: 0.75, y: 0.75, isAbsent: false},
];


export default function Stage() {
    return (
        <View style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT, backgroundColor: 'gray' }}>
            {/* Circle design */}
            {marker.map((m) => (
                <View key={m.id} style={{
                    position: 'absolute',
                    width: MARKER_SIZE,
                    height: MARKER_SIZE,
                    borderRadius: MARKER_SIZE/2,
                    backgroundColor: 'lightblue',
                    left: m.x * STAGE_WIDTH - MARKER_SIZE/2,
                    top: m.y * STAGE_HEIGHT - MARKER_SIZE/2,
            }}>
                <Text style={{ textAlign: 'center', lineHeight: MARKER_SIZE }}>{m.label}</Text>
            </View>
            ))}
         </View>
    );
}