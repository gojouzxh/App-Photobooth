// Saving to the phone's gallery. After changing this file run: npm run bundle
import { Capacitor } from "@capacitor/core";
import { Media } from "@capacitor-community/media";

const ALBUM = "Tinsel";

async function albumId() {
  const { path } = await Media.getAlbumsPath();
  const find = async () =>
    (await Media.getAlbums()).albums.find((a) => a.name === ALBUM && a.identifier.startsWith(path));
  let album = await find();
  if (!album) {
    await Media.createAlbum({ name: ALBUM });
    album = await find();
  }
  return album.identifier;
}

if (Capacitor.getPlatform() === "android") {
  window.tinselSave = async (dataUrl, fileName) =>
    Media.savePhoto({ path: dataUrl, fileName, albumIdentifier: await albumId() });
}
