// Adds the camera permission to the Android project that "cap add android" creates.
const fs = require("fs");
const file = "android/app/src/main/AndroidManifest.xml";
let xml = fs.readFileSync(file, "utf8");
const add = [
  '<uses-permission android:name="android.permission.CAMERA" />',
  '<uses-feature android:name="android.hardware.camera.any" android:required="false" />',
].filter((line) => !xml.includes(line));
xml = xml.replace("</manifest>", add.map((l) => "    " + l + "\n").join("") + "</manifest>");
fs.writeFileSync(file, xml);
console.log("Camera permission added");
