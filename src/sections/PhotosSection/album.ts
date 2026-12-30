// Paste the shared Google Drive folder's link between the quotes.
// The button and the QR code both use it. While it is empty, the finished website
// hides this section; only the preview on this computer shows it, with a sample code.
const ALBUM_LINK = "";

const SAMPLE_LINK = "https://drive.google.com/";

export const albumUrl: string = ALBUM_LINK || (import.meta.env.DEV ? SAMPLE_LINK : "");
