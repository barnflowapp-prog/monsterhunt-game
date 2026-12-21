# Monster Hunt

Een kleine Nederlandstalige browsergame voor kinderen van ongeveer 6–8 jaar. Raad monsters aan de hand van hun silhouet, leer een weetje en vul de Monsterdex.

## Spelen

Open `index.html` in een moderne browser. Er zijn geen installatie of extra pakketten nodig.

## Eigen afbeeldingen toevoegen

De voorbeeldmonsters en illustraties in `assets/monsters/` zijn origineel voor deze demo gemaakt. Je kunt een SVG-bestand vervangen door eigen artwork waarvoor je toestemming hebt. Houd dezelfde bestandsnaam aan, of pas het veld `image` van het betreffende monster aan in `game.js`. De afbeelding wordt als silhouet getoond tijdens het raden en in kleur wanneer het monster is gevonden.

Gebruik alleen afbeeldingen die je zelf hebt gemaakt of waarvoor je de benodigde rechten hebt. De game bevat geen Pokémon-afbeeldingen.

## Voortgang

Gevonden monsters worden lokaal in de browser opgeslagen met `localStorage`; er worden geen gegevens naar een server verstuurd.
