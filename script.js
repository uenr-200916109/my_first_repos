

const myText = document.getElementById("myText");
const mysubmit = document.getElementById("mysubmit");
const resultElement = document.getElementById("resultElement");
let age;

function button() {
    age = myText.value;
    age = Number(age); // Make sure it’s a number

    if (age >= 100) {
        resultElement.textContent = `You are too old to take part`;
        console.log(`You are too old to take part`);
    }
    else if (age === 0) {
        resultElement.textContent = `The age is not valid`;
        console.log(`The age is not valid`);
    }
    else if (age <= 18) {
        resultElement.textContent = `You qualify to register`;
        console.log(`You qualify to register`);
    }
    else {
        resultElement.textContent = `You must be 18 before`;
        console.log(`You must be 18 before`);
    }
}
