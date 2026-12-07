import { Formation, Marker } from '../app/types';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import DraggableMarker from './DraggableMarker';
import { StageMarkings } from './StageMarkings';
import { useState } from 'react';

const STAGE_WIDTH = 300;
const STAGE_HEIGHT = 300;

const initialFormations: Formation[] = [
    {
        id: 1,
        project: 1,
        formationName: 'Formation 1',
        position: 1,
        markers: [
            { id: 1, formationID: 1, label: 1, x: 0.5, y: 0.5, isAbsent: false },
            { id: 2, formationID: 1, label: 2, x: 0.25, y: 0.75, isAbsent: false },
            { id: 3, formationID: 1, label: 3, x: 0.75, y: 0.75, isAbsent: false },
        ],
    },
];

export default function Stage() {
    // All formations live here, plus which one is on screen
    const [formations, setFormations] = useState<Formation[]>(initialFormations);
    const [currentIndex, setCurrentIndex] = useState(0);

    const current = formations[currentIndex];
    const markers = current.markers;

    // Save a dragged marker's new position into the CURRENT formation only
    const moveMarker = (id: number, x: number, y: number) => {
        setFormations((prev) =>
            prev.map((f, i) =>
                i !== currentIndex
                    ? f
                    : { ...f, markers: f.markers.map((m) => (m.id === id ? { ...m, x, y } : m)) }
            )
        );
    };

    // Same dancers appear in every formation, so add/remove applies to all of them
    const addMarker = () => {
        const highestId = Math.max(0, ...markers.map((m) => m.id));
        const highestLabel = Math.max(0, ...markers.map((m) => m.label));

        setFormations((prev) =>
            prev.map((f) => {
                const newMarker: Marker = {
                    id: highestId + 1,
                    formationID: f.id,
                    label: highestLabel + 1,
                    x: 0.5,
                    y: 0.5,
                    isAbsent: false,
                };
                return { ...f, markers: [...f.markers, newMarker] };
            })
        );
    };

    const removeMarker = () => {
        if (markers.length === 0) return;
        const highestLabel = Math.max(...markers.map((m) => m.label));

        setFormations((prev) =>
            prev.map((f) => ({ ...f, markers: f.markers.filter((m) => m.label !== highestLabel) }))
        );
    };

    // New formation starts as a copy of the current one, then you rearrange it
    const addFormation = () => {
        const newId = Math.max(...formations.map((f) => f.id)) + 1;
        const copy: Formation = {
            id: newId,
            project: current.project,
            formationName: `Formation ${formations.length + 1}`,
            position: formations.length + 1,
            markers: current.markers.map((m) => ({ ...m, formationID: newId })),
        };
        setFormations([...formations, copy]);
        setCurrentIndex(formations.length); // jump to the new one
    };

    return (
        <View style={styles.container}>
            {/* Formation tabs */}
            <View style={styles.row}>
                {formations.map((f, i) => (
                    <Pressable
                        key={f.id}
                        onPress={() => setCurrentIndex(i)}
                        style={[styles.tab, i === currentIndex && styles.tabActive]}
                    >
                        <Text style={i === currentIndex ? styles.tabTextActive : styles.tabText}>
                            {f.formationName}
                        </Text>
                    </Pressable>
                ))}
                <Pressable onPress={addFormation} style={styles.tab}>
                    <Text style={styles.tabText}>+ New</Text>
                </Pressable>
            </View>

            {/* The stage */}
            <View style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT, backgroundColor: 'gray' }}>
                <StageMarkings stageWidth={STAGE_WIDTH} stageHeight={STAGE_HEIGHT} />
                {markers.map((m) => (
                    <DraggableMarker
                        // formation id in the key: switching formation remounts the
                        // markers so they start from that formation's saved positions
                        key={`${current.id}-${m.id}`}
                        marker={m}
                        stageWidth={STAGE_WIDTH}
                        stageHeight={STAGE_HEIGHT}
                        onMove={moveMarker}
                    />
                ))}
            </View>

            {/* Dancer controls */}
            <View style={styles.row}>
                <Pressable onPress={addMarker} style={styles.button}>
                    <Text style={styles.buttonText}>Add dancer</Text>
                </Pressable>
                <Pressable onPress={removeMarker} style={[styles.button, styles.removeButton]}>
                    <Text style={styles.buttonText}>Remove dancer</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { gap: 12, alignItems: 'center' },
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center', maxWidth: STAGE_WIDTH },
    tab: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 16, borderWidth: 1, borderColor: 'gray' },
    tabActive: { backgroundColor: '#1e5aa8', borderColor: '#1e5aa8' },
    tabText: { color: '#333' },
    tabTextActive: { color: 'white', fontWeight: '600' },
    button: { backgroundColor: '#1e5aa8', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8 },
    removeButton: { backgroundColor: '#b03a3a' },
    buttonText: { color: 'white', fontWeight: '600' },
});
