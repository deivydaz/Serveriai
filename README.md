# FRAGWATCH — CS 1.6 Monitor

Profesionalaus dizaino CS 1.6 serverių stebėjimo PWA projektas.

## Funkcijos
- Serverių pridėjimas pagal IP / domeną ir pasirenkamą query port.
- ONLINE / OFFLINE būsena, serverio pavadinimas, žemėlapis, žaidėjų skaičius, ping, slaptažodžio apsauga ir žaidėjų vardai / rezultatai.
- Automatinis atnaujinimas kas 10 sekundžių, bendros statistikos kortelės.
- Prisitaikantis dizainas telefonui ir kompiuteriui.
- PWA piktograma ir galimybė įsidėti į pradžios ekraną.

## Diegimas į Render
1. Išarchyvuok ZIP.
2. Įkelk aplanko turinį į GitHub repozitoriją.
3. Render.com pasirink **New → Web Service** ir prijunk repozitoriją.
4. Nustatymai: Build Command `npm install`, Start Command `npm start`.
5. Deploy. Render suteiks HTTPS adresą.

Pastaba: ši versija dar nėra paskelbta internete. Viešą nuorodą gausi tik įdiegęs projektą į hostingo paslaugą. Nemokamas Render planas gali užmigti po neveiklumo.

## Įsidėjimas į ekraną
- Android / Chrome: atidaryk HTTPS adresą → ⋮ → „Add to Home screen“ arba „Install app“.
- Windows / Chrome: atidaryk puslapį → Chrome meniu → „Install page as app“, jei siūloma.

## Techninė pastaba
Serverio informacija gaunama serverio pusėje per GameDig / UDP A2S. Hostingo paslauga turi leisti išeinantį UDP srautą. Kai kurie hostingo tiekėjai ar serveriai gali blokuoti tokias užklausas. Numatytoji užklausa į 27015 prievadą.
