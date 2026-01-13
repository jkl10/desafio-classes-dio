class heroi{
    constructor(name, age, type) {
        this.name = name;
        this.age = age;
        this.type = type;
    };

    attack() {
        if(this.type === "guerreiro") {
            this.ataque = "espada";
            return this.ataque;
        } else if(this.type === "mago") {
            this.ataque = "magia";
            return this.ataque;
        } else if(this.type === "monge") {
            this.ataque = "usou artes marciais";
            return this.ataque;
        } else if(this.type === "ninja") {
            this.ataque = "shuriken";
            return this.ataque;
        } else{
            return console.log("tipo inexistente");
        };
    };
};

let personagens = [["vivi", 23, "ninja"],
    ["craudio", 34, "guerreiro"],
    ["fernando", 23, "mago"],
    ["minnie", 54, "ninja"]
];

for(index in personagens) {
    let personagem = new heroi(personagens[index][0], personagens[index][1], personagens[index][2]);
    console.log(`O ${personagem.type} atacou usando ${personagem.attack()}`);
};