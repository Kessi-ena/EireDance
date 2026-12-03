import { Marker } from '../app/types';
import { View, Text } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useSharedValue, useAnimatedStyle } from 'react-native-reanimated';

const MARKER_SIZE = 32;

type Props = {
    marker: Marker;
    stageWidth: number;
    stageHeight: number;
};

export default function DraggableMarker({ marker, stageWidth, stageHeight }: Props){
    //Position as shared values
    const x = useSharedValue(marker.x * stageWidth);
    const y = useSharedValue(marker.y * stageHeight);
    
    const animatedStyle = useAnimatedStyle(() => ({
    left: x.value - MARKER_SIZE / 2,
    top: y.value - MARKER_SIZE / 2,

    }));

    // Stage 3: where the marker was when the touch began
    const startX = useSharedValue(0);
    const startY = useSharedValue(0);
    
    // Stage 3: the drag gesture
    const pan = Gesture.Pan()
        .onStart(() => { startX.value = x.value; startY.value = y.value; })
        .onUpdate((event) => { x.value = startX.value + event.translationX; y.value = startY.value + event.translationY; });

    return (
        <GestureDetector gesture={pan}>
            <Animated.View style={[
                {
                    position: 'absolute',
                    width: MARKER_SIZE,
                    height: MARKER_SIZE,
                    borderRadius: MARKER_SIZE/2,
                    backgroundColor: 'lightblue',
                },
                animatedStyle
            ]}>
            <Text style={{ textAlign: 'center', lineHeight: MARKER_SIZE }}>{marker.label}</Text>
            </Animated.View>
        </GestureDetector>
    );

}
    