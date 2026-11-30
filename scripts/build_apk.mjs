// İmzalı APK üretir → release/Takiple.apk
// Şifre Anahtarlık'tan alınır (TAKIPLE_ANDROID_KEYSTORE_PASSWORD), hiçbir dosyaya yazılmaz.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const env = { ...process.env };
if (!env.TAKIPLE_ANDROID_KEYSTORE_PASSWORD) {
  env.TAKIPLE_ANDROID_KEYSTORE_PASSWORD = execFileSync('anahtarlik', ['al', 'TAKIPLE_ANDROID_KEYSTORE_PASSWORD'], { encoding: 'utf8' }).trim();
}
if (!env.JAVA_HOME) {
  try { env.JAVA_HOME = execFileSync('/usr/libexec/java_home', ['-v', '21'], { encoding: 'utf8' }).trim(); } catch {}
}
env.ANDROID_HOME = env.ANDROID_HOME || '/opt/homebrew/share/android-commandlinetools';

execFileSync('./gradlew', ['assembleRelease', '--console=plain', '-q'], { cwd: path.join(root, 'android'), env, stdio: 'inherit' });

const apk = path.join(root, 'android/app/build/outputs/apk/release/app-release.apk');
const outDir = path.join(root, 'release');
fs.mkdirSync(outDir, { recursive: true });
const out = path.join(outDir, 'Takiple.apk');
fs.copyFileSync(apk, out);
console.log(`\nAPK hazır: release/Takiple.apk  (sürüm ${pkg.version}, ${(fs.statSync(out).size / 1048576).toFixed(1)} MB)`);
