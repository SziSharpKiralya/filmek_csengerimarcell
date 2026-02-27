export class FilmVetites {
    constructor(cim, korhatar, mufaj, kezdes) {
        this.cim = cim;
        this.korhatar = korhatar;
        this.mufaj = mufaj;
        this.kezdes = kezdes;
    }

    toString() {
        return `${this.cim} ${this.korhatar} ${this.mufaj} ${this.kezdes}`;
    }
}