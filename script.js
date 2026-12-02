
function show(text) {
    console.log(text)
}

//инкапсуляция 
class Character {
    #hp;

    constructor(name, hp, attackPower, weapon) {
        this.name = name;
        this.#hp = hp;
        this.attackPower = attackPower;
        this.weapon = weapon;
    }

    get hp() {
        return this.#hp;
    }

     get raceRu() {
        const className = this.constructor.name; 
        if (className === 'Orc') return 'Орк';
        if (className === 'Dwarf') return 'Гном';
        if (className === 'Elf') return 'Эльф';
        if (className === 'Human') return 'Человек';
        return 'Герой';
    }

    takeDamage(amount) {
        this.#hp = this.#hp - amount;
        if (this.#hp < 0) {
            this.#hp = 0;
        }
        show(`${this.raceRu} ${this.name} получает ${amount} урона, осталось HP: ${this.#hp}`)
    }

    attack(target) {
        show(`${this.raceRu} ${this.name} бьет оружием ${this.weapon}`)
        target.takeDamage(this.attackPower);
    }

    isAlive() {
        return this.#hp > 0;
    }
}

//наследование и полиморфизм 
class Orc extends Character {
    //обращение к конструктору 
    constructor(name) {
        super(name, 130, 13, 'Топор');
    }

    attack(target) {
        show(`${this.raceRu} ${this.name} бьет топором`);
        target.takeDamage(this.attackPower + 5); //добавление
    }
}

//Гном
class Dwarf extends Character {
    constructor(name) {
        super(name, 120, 15, 'Молот');
    }

    takeDamage(amount) {
        show(`${this.raceRu} ${this.name} защищается щитом`);
        super.takeDamage(amount - 4);
    }
}

class Elf extends Character {
    constructor(name) {
        super(name, 110, 22, 'Лук');
    }
}

class Human extends Character {
    constructor(name) {
        super(name, 120, 15, "Меч");
    }
}

//фабрика
class CharacterFactory {
    static create(race, name) {
        if (race === 'Орк') return new Orc(name);
        if (race === 'Гном') return new Dwarf(name);
        if (race === 'Эльф') return new Elf(name);
        if (race === 'Человек') return new Human(name);
    }
}

    const arena = [
        CharacterFactory.create('Орк', 'босс кфс'),
        CharacterFactory.create('Гном', 'скуфяра'),
        CharacterFactory.create('Эльф', 'чупа-чупс'),
        CharacterFactory.create('Человек', 'жопочес')
    ];

    show('Бой начался!');

    while (arena.filter(pers => pers.isAlive()).length > 1) {
        //список тех, кто еще жив на данный момент
        const alive = arena.filter(h => h.isAlive());

        for (let attacker of alive) {
            // Если персонаж убит до его хода, он пропускает ход
            if (!attacker.isAlive()) continue;

            // выбираем всех живых врагов, кроме самого себя
            const targets = alive.filter(t => t !== attacker && t.isAlive());
            if (targets.length === 0) break;

            // Выбираем одну случайную цель из списка живых врагов
            const target = targets[Math.floor(Math.random() * targets.length)];

            // удар
            attacker.attack(target);

            // Если цель погибла после удара
            if (!target.isAlive()) {
                show(`${target.raceRu} ${target.name} погиб!`);
            }
        }
    }

    const winner = arena.find(pers => pers.isAlive());
    show(`ПОБЕДИТЕЛЬ: ${winner.raceRu} ${winner.name.toUpperCase()} !`);
