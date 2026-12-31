set -e
cd "$(dirname "$0")"; export JAVA_TOOL_OPTIONS= _JAVA_OPTIONS=
rm -rf o; mkdir -p o/c o/r
aapt2 compile --dir res -o o/r.zip
aapt2 link -I lib/fw.apk --manifest AndroidManifest.xml -o o/u.apk o/r.zip --auto-add-overlay
javac -nowarn -source 8 -target 8 -encoding UTF-8 -bootclasspath lib/a35.jar:/usr/lib/android-sdk/platforms/android-23/android.jar -d o/c src/kr/castle/game/*.java 2>&1 | grep -v "warning\|^Note" || true
dalvik-exchange --dex --min-sdk-version=26 --output=o/classes.dex o/c
(cd o && zip -q u.apk classes.dex)
zipalign -f -p 4 o/u.apk o/a.apk
apksigner sign --ks key/castle.keystore --ks-pass file:key/pass.txt --ks-key-alias castle --out castle.apk o/a.apk
apksigner verify --verbose castle.apk | head -5; ls -la castle.apk; aapt dump badging castle.apk | head -12
