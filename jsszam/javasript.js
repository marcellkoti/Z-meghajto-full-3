const min = 1;
const max = 20;
const targetNumber = Math.floor(Math.random() * (max - min + 1)) + min;

let attempts = 0;
let guess;

while (true) {
  guess = prompt("Gondoltam egy számra 1 és 20 között. Mi a tipped?");

  // Ha a felhasználó a "Mégse" gombra kattint
  if (guess === null) {
    alert("Köszönöm, hogy játszottál! Viszlát!");
    break;
  }

  // Konvertálás számra és hibakezelés
  guess = parseInt(guess, 10);
  if (isNaN(guess) || guess < min || guess > max) {
    alert("Kérlek, adj meg egy érvényes számot 1 és 20 között!");
    continue;
  }

  attempts++;

  // Eltalálta a számot
  if (guess === targetNumber) {
    alert(`Gratulálok! ${attempts} próbálkozásból eltaláltad a számot, ami a ${targetNumber} volt.`);
    break;
  } else if (guess < targetNumber) {
    alert("A gondolt szám nagyobb.");
  } else {
    alert("A gondolt szám kisebb.");
  }
}