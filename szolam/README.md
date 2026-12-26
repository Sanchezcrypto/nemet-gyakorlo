# Szólam

German practice for Hungarian speakers. Choose a lesson, answer prompts and revisit mistakes. The interface and explanations are in Hungarian.

A német gyakorlóban válassz leckét, majd gyakorold újra a hibás válaszokat.

## Run locally

Run `python3 -m http.server 8000 --bind 127.0.0.1` from this folder and open http://127.0.0.1:8000. No build or account required. Use a separate port for each app. Browser storage is local to the origin and unencrypted. Clearing site data removes saved entries.

## Contributing

Run `node smoke.cjs` with Node 18 or newer. Test in a clean browser profile, save a change and reload to check persistence. Include reproduction steps and expected results in issues. Use fictional examples only. Keep pull requests focused and document any storage format changes.

Licensed under Apache-2.0.

## Gyakorlás és adatkezelés

Az „Írd le!” részben külön gyakorolhatod a szavakat és a mondatokat. A kártyák két fordítási iránya külön számít. Az Okos ismétlés a 29 lecke már gyakorolt feladataiból válogat. A haladás, a gyakorlások száma és az utoljára választott feladattípus a böngészőben marad.

A kliens a hibás válaszokat a saját kiszolgálója /api/mistakes útvonalára küldi. Az egyszerű helyi fájlkiszolgáló nem menti ezeket. A szóközt és az egybetűs írásos próbálkozásokat kihagyja a hibanaplóból. A böngészőben tárolt haladás törlése a szerver naplóját nem érinti.

## Opcionális szerver

A tároló gyökerében a Node.js 22 vagy újabb verziójával futtasd a `node build.mjs` parancsot. A létrejövő `dist/server/index.js` egy Cloudflare Worker. A Sites saját telepítési konfigurációjának útvonalát első argumentumként adhatod meg. A naplózáshoz csatlakoztass egy D1 adatbázist `DB` néven, és alkalmazd a `drizzle/0000_mistakes.sql` sémát.

A Worker csak olyan hitelesített, privát környezetben használható biztonságosan, ahol a belépést kezelő szolgáltatás állítja be az `oai-authenticated-user-id` fejlécet, és a kliens nem írhatja felül. A napló tartalmazza a felhasználó azonosítóját, az időpontot, a feladatot, a beírt választ és a helyes megoldást. A tároló csak az üres adatbázis sémáját tartalmazza.
