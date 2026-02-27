import * as readline from 'node:readline/promises';
import { FilmVetites } from "./FilmVetites.js";

export async function ujFilm() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    const cim = await rl.question("A film címe: ");
    const mufaj = await rl.question("A film műfaja: ");
    let korhatar;
    if (mufaj == "horror") {
        korhatar = 18;
    } 
    else {
        korhatar = parseInt(await rl.question("A film korhatára: "));
    }
    const kezdes = await rl.question("A film kezdése: ");
    rl.close();

    const ujAdat = new FilmVetites(cim, korhatar, mufaj, kezdes);

    return ujAdat;
}