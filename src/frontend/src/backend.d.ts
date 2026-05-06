import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface Suggestions {
    titles: Array<string>;
    descriptions: Array<string>;
}
export interface HistoryEntry {
    id: bigint;
    suggestions: Suggestions;
    request: GenerationRequest;
    createdAt: Timestamp;
}
export interface GenerationRequest {
    topic: string;
    titleLength: TitleLength;
    tone: Tone;
}
export enum TitleLength {
    long_ = "long",
    short_ = "short",
    medium = "medium"
}
export enum Tone {
    humorous = "humorous",
    clickbait = "clickbait",
    professional = "professional",
    casual = "casual",
    inspirational = "inspirational"
}
export interface backendInterface {
    clearHistory(): Promise<void>;
    generate(request: GenerationRequest): Promise<Suggestions>;
    getHistory(): Promise<Array<HistoryEntry>>;
}
