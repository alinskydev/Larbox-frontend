export interface Image {
    original: { raw: string };
    [size: string]: Record<string, string>;
}
