// Eski Android eklentilerini güncel Android derleme araçlarıyla uyumlu hâle getirir (npm install sonrası çalışır).
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const file = path.join(root, 'node_modules/@capacitor-community/speech-recognition/android/build.gradle');
if (fs.existsSync(file)) {
  const before = fs.readFileSync(file, 'utf8');
  const after = before
    .replace("getDefaultProguardFile('proguard-android.txt')", "getDefaultProguardFile('proguard-android-optimize.txt')")
    .replace(/\blintOptions\s*\{/, 'lint {');
  if (after !== before) {
    fs.writeFileSync(file, after);
    console.log('speech-recognition eklentisi yamalandı');
  }
}
