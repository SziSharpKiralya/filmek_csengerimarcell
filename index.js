import { FilmVetites } from "./FilmVetites.js";
import { ujFilm, beolvas } from "./filmkezeles.js";

// const adat1 = new FilmVetites("Első film", 18, "sci-fi", "19:10");
// console.log(adat1.toString());

// const adat2 = await(ujFilm());
// console.log(adat2.toString());

const adat3 = await(ujFilm());
console.log(adat3.toString());
console.log("_________________");


// let filmekLista = beolvas();
// filmekLista.forEach(film => {
//     console.log(film.toString());
// });

// Olvasd be a fájlt a beolvas() segítségével, a végeredményt mentsd el egy lokális változóba:
let ujFilmekLista = [];
ujFilmekLista = beolvas();

// Ehhez a listához fűzz hozzá egy elemet az ujFilm() segítségével:
const hozzafuzottAdat = await(ujFilm());
ujFilmekLista.push(hozzafuzottAdat);

// Listázd ki a konzolra, felhasználó által is érthető módon, a „sci-fi” műfajú filmeket:
ujFilmekLista.forEach(film => {
    if (film.mufaj == "sci-fi" ) {
        console.log(film.toString());
    }
});

// +npm start-al már indítható a program