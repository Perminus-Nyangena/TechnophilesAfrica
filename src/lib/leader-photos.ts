import mark from "@/assets/leaders/mark-bruce-okeyo.jpg";
import isabella from "@/assets/leaders/isabella-nyamoita.jpg";

const photos: Record<string, string> = { "Mark Bruce Okeyo": mark, "Isabella Nyamoita": isabella };
export const leaderPhoto = (name: string): string | undefined => photos[name];
