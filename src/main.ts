// type for species
// type for position
// Animal class
// ecosystem class
/*
Rules per turn
1. Grass grows randomly in empty cells
2. Rabbits move to nearby grass if possible
3. rabbits eat grass and gain energy
4. Foxes move toward nearby rabbits
5. Foxes eat rabbits and gain energy
6. Animals lose energy each turn.
7. Animals reproduce if energy is high enough.
8. Animals die if energy reaches zero.
*/


type Position = {
    x: number,
    y: number,
};

type Species = "rabbit" | "fox";

class Animal {
    species: Species;
    position: Position;
    energy: number;

    constructor(species: Species, position: Position, energy: number) {
        this.species = species;
        this.position = position;
        this.energy = energy;
    }
}

class Ecosystem {
    readonly width: number;
    readonly height: number;
    animals: Animal[];
    grass: Set<string>;

    constructor(width: number, height: number, animals: Animal[], grass: Set<string>) {
        this.width = width;
        this.height = height;
        this.animals = animals;
        this.grass = grass;
    }

    step(): void {
        //one turn
    }

    render(): void {
        //print grid
    }

}

function getRandomInt(max: number): number {
    return Math.floor(Math.random() * max);
}

function generateAnimals(rabbits: number, foxes: number): Animal[] {
    const animals: Animal[] = [];
    for (let i = 0; i < rabbits; i++) {
        const rb = new Animal('rabbit',{x: getRandomInt(20), y: getRandomInt(20) }, 10);
        animals.push(rb);
    }
    for (let i = 0; i < foxes; i++) {
        const fx = new Animal("fox",{x: getRandomInt(20), y: getRandomInt(20) }, 10);
        animals.push(fx);
    }
    return animals;
}


console.log(generateAnimals(10, 3));