import { FilmVetites } from "./FilmVetites.js";
import { ujFilm, beolvas } from "./filmkezeles.js";

const adat1 = new FilmVetites("Első film", 18, "sci-fi", "19:10");
console.log(adat1.toString());

const adat2 = await(ujFilm());
console.log(adat2.toString());

let filmekLista = beolvas();
filmekLista.forEach(film => {
    console.log(film.toString());
});
