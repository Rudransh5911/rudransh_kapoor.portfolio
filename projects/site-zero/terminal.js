const terminal = document.querySelector("#game-terminal");
const playButton = document.querySelector("#play-game");
const closeButton = document.querySelector("#close-game");
const gameInput = document.querySelector("#game-input");
const gameForm = document.querySelector("#game-form");
const gameOutput = document.querySelector("#game-output");

const directions = {
    N: [-1, 0],
    S: [1, 0],
    E: [0, 1],
    W: [0, -1]
};

let player;
let monsters;
let coconuts;
let stage;
let started = false;

function print(text = "") {
    gameOutput.textContent += text + "\n";
    gameOutput.scrollTop = gameOutput.scrollHeight;
}

function startGame() {
    gameOutput.textContent = "";

    player = {
        name: "",
        row: 0,
        col: 0,
        health: 100,
        maxHealth: 100,
        level: 1,
        kills: 0
    };

    monsters = {
        "2,6": "Monster 1",
        "5,5": "Monster 2",
        "8,3": "Final Monster"
    };

    coconuts = ["1,2", "3,2", "7,2"];

    stage = "selection";
    started = true;

    print("========================");
    print("       SITE ZERO");
    print("========================");
    print();
    print("Browser gameplay demo");
    print();
    print("Choose Soldier");
    print("A. Ghost");
    print("B. Smoke");
    print("Select A or B:");
}

function showLocation() {
    const position = `${player.row},${player.col}`;

    print();

    if (player.health <= 0) {
        print("Game over.");
        print("Enter R to restart.");
        stage = "finished";
        return;
    }

    if (position === "9,9" && player.kills === 3) {
        print("You reached the escape boat!");
        print("You rescued Dr. J.");
        print("Congratulations! You won SITE ZERO!");
        print("Enter R to restart.");
        stage = "finished";
        return;
    }

    print(`Location: [${position}]`);

    if (position === "0,0") {
        print("You are at the helicopter crash site.");
    } else if (position === "0,1") {
        print("Dr. J is injured and needs your help.");
    } else if (monsters[position]) {
        print(`You encountered ${monsters[position]}!`);
    } else if (coconuts.includes(position)) {
        print("You found a coconut.");
    } else if (position === "9,9") {
        print("You found the escape boat.");
    } else {
        print("You are exploring the island.");
    }

    print(`Health: ${player.health}/${player.maxHealth}`);
    print(`Level: ${player.level}`);
    print(`Monsters defeated: ${player.kills}/3`);

    if (coconuts.includes(position) &&
        player.health < player.maxHealth) {

        stage = "coconut";
        print("Eat the coconut? (Y/N):");

    } else {
        stage = "playing";
        print("Command:");
    }
}

function handleCommand(command) {

    if (command === "R") {
        startGame();
        return;
    }

    if (stage === "finished") {
        print("Enter R to restart.");
        return;
    }

    if (stage === "selection") {

        if (command !== "A" && command !== "B") {
            print("Invalid selection. Enter A or B.");
            return;
        }

        player.name = command === "A" ? "Ghost" : "Smoke";

        print(`Soldier selected: ${player.name}`);
        print();
        print("Your helicopter has crashed on Komodo Island.");
        print("Find a boat to rescue the injured doctor.");
        print("Defeat the monster in each section to proceed.");
        print("Coconuts restore your health.");
        print("Commands: N, S, E, W | K to fight | R to restart");

        showLocation();
        return;
    }

    const position = `${player.row},${player.col}`;

    if (stage === "coconut") {

        if (command === "Y") {
            player.health = player.maxHealth;

            coconuts = coconuts.filter(
                coconut => coconut !== position
            );

            print("Your health is restored.");

        } else if (command !== "N") {
            print("Enter Y or N.");
            return;
        }

        stage = "playing";
        print(`Health: ${player.health}/${player.maxHealth}`);
        print("Command:");
        return;
    }

    if (Object.hasOwn(directions, command)) {

        const [rowChange, colChange] = directions[command];

        const newRow = player.row + rowChange;
        const newCol = player.col + colChange;

        if (newRow < 0 || newRow >= 10 ||
            newCol < 0 || newCol >= 10) {

            print("You cannot move outside the island.");

        } else if (
            (newRow >= 6 && player.kills < 2) ||
            (newRow >= 3 && player.kills < 1)
        ) {

            print("Defeat the monster in this section first.");

        } else {
            player.row = newRow;
            player.col = newCol;
        }

    } else if (command === "K") {

        const monster = monsters[position];

        if (!monster) {
            print("No monster here.");

        } else if (
            monster === "Final Monster" &&
            player.health < player.maxHealth
        ) {

            print("You need full health to fight this monster.");

        } else {

            player.health -= Math.floor(player.maxHealth / 2);

            if (player.health > 0) {

                delete monsters[position];
                player.kills++;

                print(`You defeated ${monster}!`);

                if (player.level < 3) {
                    player.level++;
                    player.maxHealth += 25;
                    print("Level up!");
                }
            }
        }

    } else {
        print("Unknown command.");
    }

    showLocation();
}

playButton.addEventListener("click", function () {

    terminal.showModal();

    if (!started) {
        startGame();
    }

    gameInput.focus();
});

closeButton.addEventListener("click", function () {
    terminal.close();
});

gameForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const command = gameInput.value.trim().toUpperCase();

    if (!command) return;

    gameInput.value = "";

    print("❯ " + command);

    handleCommand(command);

    gameInput.focus();
});