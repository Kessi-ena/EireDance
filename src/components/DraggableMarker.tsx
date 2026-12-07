import { Marker } from '../app/types';
import { Text } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useSharedValue, useAnimatedStyle } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

const MARKER_SIZE = 32;
const HALF = MARKER_SIZE / 2;

type Props = {
    marker: Marker;
    stageWidth: number;
    stageHeight: number;
    //called when a drag finishes, with the new position as 0-1 fractions
    onMove: (id: number, x: number, y: number) => void;
};

export default function DraggableMarker({ marker, stageWidth, stageHeight, onMove }: Props) {
    // Position as shared values (pixels)
    const x = useSharedValue(marker.x * stageWidth);
    const y = useSharedValue(marker.y * stageHeight);

    const animatedStyle = useAnimatedStyle(() => ({
        left: x.value - HALF,
        top: y.value - HALF,
    }));

    // Where the marker was when the touch began
    const startX = useSharedValue(0);
    const startY = useSharedValue(0);

    const pan = Gesture.Pan()
        .onStart(() => {
            startX.value = x.value;
            startY.value = y.value;
        })
        .onUpdate((event) => {
            // NEW: clamp so a marker can't be dragged off the stage
            x.value = Math.min(Math.max(startX.value + event.translationX, HALF), stageWidth - HALF);
            y.value = Math.min(Math.max(startY.value + event.translationY, HALF), stageHeight - HALF);
        })
        .onEnd(() => {
            // this callback runs on the UI thread, so hop back to the
            // JS thread to save the final position into React state
            scheduleOnRN(onMove, marker.id, x.value / stageWidth, y.value / stageHeight);
        });

    return (
        <GestureDetector gesture={pan}>
            <Animated.View
                style={[
                    {
                        position: 'absolute',
                        width: MARKER_SIZE,
                        height: MARKER_SIZE,
                        borderRadius: HALF,
                        backgroundColor: 'lightblue',
                    },
                    animatedStyle,
                ]}
            >
                <Text style={{ textAlign: 'center', lineHeight: MARKER_SIZE }}>{marker.label}</Text>
            </Animated.View>
        </GestureDetector>
    );
}
