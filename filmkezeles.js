import * as readline from 'node:readline/promises';
import { FilmVetites } from "./FilmVetites.js";
import fs from 'node:fs';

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

export function beolvas() {
    const fajl = fs.readFileSync("./filmek.csv", "utf-8").trim();
    const sorok = fajl.split("\n");
    let adatLista = [];

    for (let i = 1; i < sorok.length; i++) {
        const sor = sorok[i].trim();
        const reszek = sor.split(";");

        const ujAdat = new FilmVetites(reszek[0], parseInt(reszek[1]), reszek[2], reszek[3]);
        adatLista.push(ujAdat);
    }

    return adatLista;
}