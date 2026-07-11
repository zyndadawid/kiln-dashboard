export interface KilnReading {
    time: Date;
    temp: number;
}

export interface KilnResponse {
    current: number;
    history: KilnReading[];
    lastUpdate: string;
}