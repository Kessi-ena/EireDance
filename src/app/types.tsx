export type Marker = {
    id: number;
    formationID: number;
    label: number;
    name?: string;
    x: number; // 0 to 1 fraction of stage width to make sure it doesn't look weird on different screen sizes
    y: number; // 0 to 1 fraction of stage height to make sure it doesn't look weird on different screen sizes
    isAbsent: boolean;
}

export type Formation = {
    id: number;
    project: number;
    formationName?: string;
    markers: Marker[];
    position: number;
}
   
