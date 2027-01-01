import type { GalleryItem } from "@/lib/types";

// Editorial captions for the supplied stills. Uploaded replacements use their own metadata.
const notes: Record<string, [string, string]> = {
  "gallery-wedding-06": ["In Her Light", "One portrait, two profiles. A hard light throws the outline of the veil across the red wall, leaving just enough room for a glance back at the camera."],
  "gallery-music-01": ["At the Water’s Edge", "The camera holds back. Two figures cross the last band of light on the lake, and the distance between their hands gives the shot its rhythm."],
  "gallery-music-02": ["Home Town", "Sarry Vaidya’s music video, directed by Maddy. The artwork brings the cast together against a single ridgeline, with the lead vocal given the foreground."],
  "gallery-wedding-01": ["Held Close", "A ring, a line of henna and the texture of the fabric. The story of the ceremony begins in a close-up."],
  "gallery-wedding-02": ["Two Hands", "A second hand enters the composition. Two rings catch the light at the same time."],
  "gallery-wedding-03": ["Between Floors", "For a moment the doors are closed. A strip of light in the mirrored lift frames the couple, away from the crowd and the colour of the ceremony."],
  "gallery-wedding-04": ["The Walk", "The two figures move through the landscape side by side. The colour of the groom’s kurta draws the eye across the frame."],
  "gallery-wedding-05": ["Ivory", "Soft light picks out the edge of a necklace and the patterns on a hand. A quiet pause before the ceremony."],
  "gallery-wedding-07": ["Under the Veil", "A close profile through the ceremony. The figures at the edges fall out of focus as the light finds the bride’s face."],
  hero: ["Off the Road", "A red jeep, a still lake and the blue of the foothills. The landscape holds steady while the performance takes the foreground."],
};

export const number = (value: number) => String(value).padStart(2, "0");

export function caption(item: GalleryItem) {
  const original = item.url.split("?")[0].endsWith(`/${item.slot}.jpg`);
  const [title, note] = (original && notes[item.slot]) || [item.category || "Studio still", item.alt];
  const craft = item.category === "Weddings" ? "Wedding cinematography"
    : item.category === "Music Videos" ? "Music video" : item.category || "Studio still";
  return { title, note, craft };
}

export function curate(items: GalleryItem[], slots: string[]) {
  const chosen = slots.map((slot) => items.find((item) => item.slot === slot))
    .filter((item): item is GalleryItem => Boolean(item));
  return [...chosen, ...items.filter((item) => !chosen.includes(item))];
}
