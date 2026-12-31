# Drakéole, l'archipel suspendu

Jeu Android d'élevage et de combat de créatures. 137 espèces, 90 étapes d'aventure, neuf îles. Tout est généré par le code : modèles, animations, décors, sons et musique.

L'APK signé est dans `dist/Drakeole.apk`.

## Construire

Il faut Node 22, un JDK, et les outils Android `aapt`, `zipalign`, `apksigner` et `dalvik-exchange`.

    npm install
    npm run apk

La première construction télécharge `android.jar` (131 Mo).

## Rangement

- `src/` : le jeu (créatures, monde, combats, économie, sons, interface)
- `android/` : l'enveloppe Android
- `test/` : simulations, parties automatiques, contrôles visuels
- `docs/CAHIER_DES_CHARGES.md` : le cahier des charges

## Clé de signature

La clé (`android/drakeole.jks`) et son mot de passe (`android/drakeole.pass`) ne sont pas dans le dépôt. Pour publier une mise à jour qui s'installe par-dessus le jeu existant, il faut y remettre les deux fichiers d'origine. Sans eux, `npm run apk` crée une nouvelle clé : l'APK marche, mais seulement en installation neuve.
