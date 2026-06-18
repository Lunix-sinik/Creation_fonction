// I.Fonctions de manipulation de chaînes :

// 1.Fonction qui inverse une chaîne donnée.

function inverserChaine(chaine) {
    // Transforme la chaîne en tableau de caractères
    let tableau = chaine.split("");

    // Inverse l'ordre des caractères
    tableau.reverse();

    // Reforme une chaîne à partir du tableau
    return tableau.join("");
}

console.log(inverserChaine("bonjour"));


// 2.Fonction qui compte le nombre de caractères dans une chaîne.

function compterCaracteres(chaine) {
    // Retourne le nombre de caractères de la chaîne
    return chaine.length;
}

console.log(compterCaracteres("bonjour"));

// 3.Fonction qui met en majuscules la première lettre de chaque mot d’une phrase.

function mettreMajuscule(phrase) {
    // Découpe la phrase en mots
    let mots = phrase.split(" ");

    // Parcourt chaque mot
    let resultat = mots.map(function(mot) {
        // Première lettre en majuscule + reste du mot
        return mot.charAt(0).toUpperCase() + mot.slice(1);
    });

    // Reconstitue la phrase
    return resultat.join(" ");
}

console.log(mettreMajuscule("jesus est roi"));



// II.Fonctions du tableau :

// 1.Fonctions pour trouver les valeurs maximales et minimales dans un tableau de nombres.
// 1.1 Trouver le maximum

function trouverMax(tableau) {
    // Math.max recherche la plus grande valeur
    return Math.max(...tableau);
}

console.log(trouverMax([5, 2, 9, 1]));

// 1.2 Trouver le minimum

function trouverMin(tableau) {
    // Math.min recherche la plus petite valeur
    return Math.min(...tableau);
}

console.log(trouverMin([5, 2, 9, 1]));



// 2.Fonction qui calcule la somme de tous les éléments d’un tableau

function sommeTableau(tableau) {
    // Variable qui va stocker la somme
    let somme = 0;

    // Parcourt tous les éléments du tableau
    for (let i = 0; i < tableau.length; i++) {

        // Ajoute l'élément courant à la somme
        somme += tableau[i];
    }

    // Retourne la somme finale
    return somme;
}

console.log(sommeTableau([1, 2, 3, 4]));



// 3.Fonction qui filtre les éléments d’un tableau en fonction d’une condition donnée.

function filtrerPairs(tableau) {

    // Garde uniquement les nombres divisibles par 2
    return tableau.filter(function(nombre) {
        return nombre % 2 === 0;
    });
}

console.log(filtrerPairs([1, 2, 3, 4, 5, 6]));



// III.Fonctions mathématiques :

// 1.Fonction pour calculer la factorielle d’un nombre donné.

function factorielle(n) {

    // Valeur de départ
    let resultat = 1;

    // Multiplie resultat par chaque nombre de 1 à n
    for (let i = 1; i <= n; i++) {
        resultat *= i;
    }

    // Retourne la factorielle
    return resultat;
}

console.log(factorielle(5));

// 2.Fonction pour vérifier si un nombre est premier ou non.

function estPremier(n) {

    // Les nombres inférieurs à 2 ne sont pas premiers
    if (n < 2) {
        return false;
    }

    // Vérifie si n est divisible par un nombre entre 2 et n-1
    for (let i = 2; i < n; i++) {

        // Si le reste est 0, le nombre n'est pas premier
        if (n % i === 0) {
            return false;
        }
    }

    // Aucun diviseur trouvé
    return true;
}

console.log(estPremier(7));
console.log(estPremier(8));


// 3.Fonction pour générer la suite de Fibonacci jusqu’à un nombre donné de termes.

function fibonacci(n) {

    // Les deux premiers termes de la suite
    let suite = [0, 1];

    // Génère les termes suivants
    for (let i = 2; i < n; i++) {

        // Chaque terme est la somme des deux précédents
        suite[i] = suite[i - 1] + suite[i - 2];
    }

    // Retourne la suite complète
    return suite;
}

console.log(fibonacci(10));