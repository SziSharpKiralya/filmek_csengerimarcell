export class FilmVetites {
    constructor(cim, korhatar, mufaj, kezdes) {
        try {
            if (cim.trim() === "") {
                throw new Error("A film címe nem lett megadva!");
            }
            if (mufaj.trim() === "") {
                throw new Error("A film műfaja nem lett megadva!");
            }
            if (isNaN(korhatar)) {
                throw new Error("A film korhatára nem lett megadva!");
            }
            if (kezdes.trim() === "") {
                throw new Error("A film időpontja nem lett megadva!");
            }

            this.cim = cim;
            this.korhatar = korhatar;
            this.mufaj = mufaj;
            this.kezdes = kezdes;
        }
        catch (er) {
            console.error(er)
        }

    }

    toString() {
        return `${this.cim} ${this.korhatar} ${this.mufaj} ${this.kezdes}`;
    }
}