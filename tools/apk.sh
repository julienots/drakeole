#!/bin/bash
# Construit l'APK signé dans dist/
set -e
cd "$(dirname "$0")/.."; R=$PWD; B=$R/build; rm -rf $B; mkdir -p $B/cls $B/gen
JAR=$R/vendor/android.jar
# trop lourd pour GitHub (131 Mo) : récupéré au premier lancement
[ -s $JAR ] || { mkdir -p $R/vendor; curl -fL -o $JAR https://repo1.maven.org/maven2/org/robolectric/android-all/14-robolectric-10818077/android-all-14-robolectric-10818077.jar; }
mkdir -p $R/dist
aapt package -f -m -J $B/gen -M android/AndroidManifest.xml -S android/res -A android/assets -I $JAR -F $B/base.apk -0 woff2
javac -nowarn -source 8 -target 8 -cp $JAR -d $B/cls $B/gen/studio/drakeole/jeu/R.java android/src/studio/drakeole/jeu/*.java 2>&1 | grep -v -E "Picked up|warning|^Note" || true
dalvik-exchange --dex --min-sdk-version=24 --output=$B/classes.dex $B/cls 2>&1 | grep -v "Picked up" || true
(cd $B && aapt add base.apk classes.dex >/dev/null)
zipalign -f -p 4 $B/base.apk $B/al.apk
# la clé et son mot de passe restent hors du dépôt (voir README)
KS=$R/android/drakeole.jks; PF=$R/android/drakeole.pass
[ -f $KS ] && [ ! -f $PF ] && { echo "Mot de passe manquant : android/drakeole.pass"; exit 1; }
[ -f $PF ] || (umask 077; openssl rand -hex 16 > $PF)
[ -f $KS ] || keytool -genkeypair -keystore $KS -storepass:file $PF -keypass:file $PF -alias jeu -keyalg RSA -keysize 2048 -validity 12000 -dname "CN=Drakeole" 2>/dev/null
apksigner sign --ks $KS --ks-pass file:$PF --ks-key-alias jeu --out dist/Drakeole.apk $B/al.apk 2>&1 | grep -v "Picked up" || true
apksigner verify --verbose --min-sdk-version 24 dist/Drakeole.apk 2>&1 | grep -E "Verif|ERROR|v[123] scheme"
ls -la dist/Drakeole.apk
