// Variables diverses
var animal = 'monkey';
var monkey = 'animal';
var x = 15;
var y = 10;
var word = 'y3ni?';
var bolliene = false;
var isTenEven = 10 % 2 === 0;

// Nom complet
var firstName = 'lobna';
var lastName = 'maalej';
var fullName = firstName + " " + lastName;

// Compteur
var count = 1;
function counter() {
  count = count + 1;
  return count;
}
counter(); // 2
counter(); // 3

// Age
var monAge = "";
console.log(monAge); // ""
monAge = 32;
console.log(monAge); // 32

// Infos utilisateur
var nom = "lobna";
var estConnecte = true;
var nombre = 15;
console.log(nom); // "lobna"
console.log(estConnecte); // true
console.log(nombre); // 15

// Somme
function sumTwoNumbers(num1, num2) {
  var result = num1 + num2;
  return result;
}
console.log(sumTwoNumbers(3, 4)); // 7

// Prix avec taxe
function priceWithTax(price, tax) {
  var taxAmount = price * tax;
  var total = price + taxAmount;
  return total;
}
console.log(priceWithTax(100, 0.15)); // 115
console.log(priceWithTax(80, 0.20));  // 96

// Calcul direct
let prixInitial = 100;
let tauxTaxe = 0.15;
let taxAmountFinal = prixInitial * tauxTaxe;
let totalFinal = prixInitial + taxAmountFinal;
console.log(totalFinal); // 115
