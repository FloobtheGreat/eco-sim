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

