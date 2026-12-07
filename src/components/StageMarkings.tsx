import { View, Text, StyleSheet } from 'react-native';

type Props = {
    stageWidth: number;
    stageHeight: number;
};

const COLUMNS = 8;
const ROWS = 4;

// Draws the grid, centre line and "front" label UNDER the markers.
// pointerEvents="none" means touches pass straight through to the markers.
export function StageMarkings({ stageWidth, stageHeight }: Props) {
    const columnLines = Array.from({ length: COLUMNS - 1 }, (_, i) => i + 1);
    const rowLines = Array.from({ length: ROWS - 1 }, (_, i) => i + 1);

    return (
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
            {/* Vertical grid lines */}
            {columnLines.map((i) => (
                <View key={`v${i}`} style={[styles.gridV, { left: (i / COLUMNS) * stageWidth }]} />
            ))}

            {/* Horizontal grid lines */}
            {rowLines.map((i) => (
                <View key={`h${i}`} style={[styles.gridH, { top: (i / ROWS) * stageHeight }]} />
            ))}

            {/* Centre line, stronger than the grid */}
            <View style={[styles.centreLine, { left: stageWidth / 2 - 1 }]} />

            {/* Audience side of the stage */}
            <Text style={styles.frontLabel}>FRONT · AUDIENCE</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    gridV: { position: 'absolute', top: 0, bottom: 0, width: 1, backgroundColor: 'rgba(255,255,255,0.15)' },
    gridH: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: 'rgba(255,255,255,0.15)' },
    centreLine: { position: 'absolute', top: 0, bottom: 0, width: 2, backgroundColor: 'rgba(255,255,255,0.5)' },
    frontLabel: {
        position: 'absolute',
        bottom: 6,
        left: 0,
        right: 0,
        textAlign: 'center',
        fontSize: 11,
        letterSpacing: 2,
        color: 'white',
        opacity: 0.8,
    },
});
