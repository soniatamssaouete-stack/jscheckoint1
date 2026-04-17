// 1.Inverser une chaîne de caractères
function reverseString(str) {
    return str.split("").reverse().join("");
}
// 2. Compter les caractères d'une chaîne
function countCharacters(str) {
    return str.length;
}

// 3. Mettre en majuscule la première lettre de chaque mot
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

// 1. Trouver le maximum et le minimum
function findMax(arr) {
    return Math.max(...arr);
}

function findMin(arr) {
    return Math.min(...arr);
}
// 2. Somme d'un tableau
function sumArray(arr) {
    return arr.reduce((acc, val) => acc + val, 0);
}
// Exemple d'utilisation :
console.log(sumArray([3, 7, 4, 9, 5,8,2])); 

// 3. Filtrer un tableau selon une condition
function filterArray(arr, conditionFn) {
    return arr.filter(conditionFn);
}

// 1. Factorielle
function factorial(n) {
    if (n < 0) return "La factorielle n'est pas définie pour les nombres négatifs.";
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}
// 2. Vérification des nombres premiers
function isPrime(n) {
    if (n <= 1) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    for (let i = 3; i <= Math.sqrt(n); i += 2) {
        if (n % i === 0) return false;
    }
    return true;
}
// 3. Suite de Fibonacci
function fibonacci(n) {
    let sequence = [];
    let a = 0, b = 1;
    for (let i = 0; i < n; i++) {
        sequence.push(a);
        [a, b] = [b, a + b]; // échange et addition
    }
    return sequence;
}
function printResult(message) {
  document.getElementById("output").innerHTML += message + "<br>";
}

// Exemple d'utilisation
printResult("Inverser : " + reverseString("Tamssaouete"));
printResult("Compter : " + countCharacters("Tamssaouete"));
printResult("Capitalize : " + capitalizeWords("tamssaouete sonia"));
printResult("Max : " + findMax([3,7,4,9,5,8,2]));
printResult("Min : " + findMin([3,7,4,9,5,8,2]));
printResult("Somme : " + sumArray([3,7,4,9,5,8,2]));
printResult("Filtrer >5 : " + filterArray([3,7,4,9,5,8,2], num => num > 5));
printResult("Factorielle(5) : " + factorial(5));
printResult("7 est premier ? " + isPrime(7));
printResult("10 est premier ? " + isPrime(10));
printResult("Fibonacci(10) : " + fibonacci(10).join(", "));
