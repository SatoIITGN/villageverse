# Saṃsāra

**The battle in your own territory**

A 3D browser game in real villages. Search the houses for guns, then fight your friends, or another village, on foot, on a motorcycle or bicycle, in the plane or in the fighter spaceship.

## Play

Open the website link shown on the right of this page. On your own computer, download all the files into one folder and open `index.html`.

This is test version 1.5 of Saṃsāra: village against village. It stands beside the normal game and does not change it.

A recent version of Chrome, Edge, Firefox or Safari is needed. If the game is slow, choose **Medium** or **Low** under **Graphics** on the start page.

| Key | What it does |
| --- | --- |
| W A S D, mouse | Walk and look around |
| Shift, Space | Run, jump |
| E | Open or close a door, pick up a gun, get on or off any vehicle, sit behind a friend |
| C | Crouch |
| V, T | View, time of day |
| Click, X | Shoot |
| Tab | Open the menu |

## Guns and fights

You start without a gun. Nineteen guns and a hand grenade lie on wooden crates inside houses all over the village, in different places every game. Press E beside one to pick it up; the gun you were holding stays there. Press G to throw away the gun in your hand; anybody can pick it up with E. A gun that was taken comes back after a minute.

Every player has 100 health. Hits to the head count double. Health comes back after six seconds without a hit. A player who is killed returns near the middle of their own village after four seconds, without a gun. The plane and the spaceship have their own guns.

## Vehicles and water

Motorcycles and bicycles stand all over the village; press E beside one to ride. While you ride, your gun hangs on your back and comes up when you shoot. You can wade into the river and the canal until the water reaches your waist, and the plane can skim over the river if it is fast, level and gentle.

## Choose your village

The start page shows your village, Sulambi at first. **Change** lets you type any other village or town, or use your location. The browser remembers it. Roads, rivers, fields, hills and the outlines of houses come from open maps; the height and the fronts of the houses are a guess. Sulambi itself is the most detailed. Other villages are loaded from the internet when you choose them (about 1 MB).

## Play against other village

Press **Play against other village**. The two nearest villages appear, and also any village close by whose players are waiting for yours. Choose one, wait until both villages are built, and press **Start the battle**.

- Up to 4 players on each side. A fifth player starts the next battle.
- The two villages stand 2 km apart, with the real land between them.
- The houses of the other village are plain blocks until you are within 250 m. Its players are drawn within 250 m on foot or on a motorcycle, and within 700 m in the plane or the spaceship.
- The other side sees only "a player from Sulambi". It gets no name, no place on the map, no messages and no voice from you. Your own team sees your name and your place.
- Only people who pressed "Play against other village" for the same two villages meet. Under **Team** (key O) there is a link for friends on your side and one for somebody in the other village.
- Each kill counts for the village. You return in your own village.

To keep the game quick, browsers connect directly where they can, as they do when you play with friends. That means a technically skilled player could find out the internet address of your connection, though the game never shows it.

## Play together

Everybody who opens the page sees who is playing, for example "Ravi is playing now (1 of 8)", without a link or a code. Ask to join sends a question to the players of that game: they see "Asha wants to join" and answer with Y (yes) or N (no). After a yes the browser remembers it, so next time one click on Join is enough. For a game that only your own group sees, press "Play with friends" and send the link to your friends once (up to 8 players in a game). When the direct way between two computers is blocked, the game goes through a free public message server (HiveMQ or EMQX), encrypted with the code of the group; talking by microphone needs the direct way. The names in the list of games can be read by everybody, so use a nickname if you like. "New group" makes a fresh link if the old one reached the wrong people. Two players fit on every bicycle, motorcycle, spaceship and plane. Everybody in a group needs the same version of the game, so reload the page after an update.

## Files

`index.html` is the page, `game.js` is the game, `map.js` is the village map, and `models.js` and `textures.js` hold the 3D models and surfaces. All five are needed.

## Credits

The bare arms in your own view match the "FPS arms" rig on [OpenGameArt](https://opengameart.org) (CC0 1.0); the skin colour follows your character. The muzzle flash is based on "Muzzle Flash" by Julius Krischan Makowka (2007, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)), made smaller and given a new, simpler shape; the changed picture is under the same licence. The title is set in [Eczar](https://github.com/rosettatype/eczar) by Rosetta (SIL Open Font License 1.1). The 21 characters are from "Ultimate Modular Men" and "Ultimate Modular Women", and the guns from a gun pack, all by [Quaternius](https://quaternius.com) (CC0 1.0). Skin tones were changed for this game. Houses, roads, river and terrain: © OpenStreetMap contributors (ODbL), Overture Maps Foundation (ODbL), land cover © ESA WorldCover (CC BY 4.0), search by Nominatim and Photon, Microsoft and Google Open Buildings, Mapzen/SRTM terrain. The motorcycle and the bicycle are "Red Commuter Motorcycle" and "Classic Roadster Bicycle" from the [Mint free 3D library](https://mint.gg/free-3d-models) (CC0 1.0), split into moving parts and made lighter for this game. The fighter spaceship is "Sci-Fi Fighter Spaceship" from the [Mint free 3D library](https://mint.gg/free-3d-models/sci-fi-fighter-spaceship) (CC0 1.0), with landing legs, cannons and engine flames added. The house fittings, road signs, street props, electricity poles, transformers and pylons were modelled for this version. Built with [three.js](https://threejs.org) (MIT licence). House heights and fronts, interiors, yards, crops, trees, the canal walls and the names of the homes are an artist's guess, not a record of real homes.
