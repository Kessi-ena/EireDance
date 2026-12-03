import {Marker} from '../app/types';
import {View} from 'react-native';
import DraggableMarker from './DraggableMarker';

const STAGE_WIDTH = 300;
const STAGE_HEIGHT = 300;

const markers: Marker[] = [
    {id: 1, formationID: 1, label: 1, x: 0.5, y: 0.5, isAbsent: false},
    {id: 2, formationID: 1, label: 2, x: 0.25, y: 0.75, isAbsent: false},
    {id: 3, formationID: 1, label: 3, x: 0.75, y: 0.75, isAbsent: false},
];


export default function Stage() {
    return (
        <View style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT, backgroundColor: 'gray' }}>
            {/* Circle design */}
            {markers.map((m) => (
                (<DraggableMarker marker={m} stageWidth={STAGE_WIDTH} stageHeight={STAGE_HEIGHT} key={m.id}/>)
            ))}
         </View>
    );
}