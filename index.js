// State
const bank = [];
const odds = [];
const evens = [];

//Functionality
//Add to  bank
function addToBank(number){
    bank.push(number);
    console.log(number);
    render();
}

//basic sort
function sort(){
    const number = bank.shift();
    if (number % 2 === 0){
        evens.push(number)
    }
    else{
        odds.push(number)
    }
};
//Sort1
function sortOne(){
    sort();
    render();
}
//sort all
function sortAll(){
    while (bank.length){
        sort();
    }
        render();
}

//Create components
//Number form for bank + buttons
function NumberForm(){
const $form = document.createElement("form");
$form.innerHTML = `
    <label>
    Add number to the Bank:
        <input name = "number" type="number" />
    </label>
    <button type="submit" data-action="add">Add Number</button>
    <button type="submit" data-action="sortOne">Sort 1</button>
    <button type="submit" data-action="sortAll">Sort all</button>
`;

$form.addEventListener("submit", (event) => {
    event.preventDefault();
    const action = event.submitter.dataset.action;

    //Determine action based on button pushed
    if(action === "add"){
        const data = new FormData($form);
        const number = data.get("number");
    //Check for 0 or ""
    if(number === null || number === "") return;

        //+ sign converts to number
        addToBank(+number)
    }
    else if(action === "sortOne"){
        sortOne();
        
    }
    else if(action === "sortAll"){
        sortAll();
    }

});
    return $form;
};

//function numberInBank
function NumberInBank(n) {
    const $span = document.createElement("span");
    $span.textContent = n;
    return $span;

}

//function NumberBank
function NumberBank(label, numbers){
    const $bank = document.createElement("section");
    $bank.classList.add("bank");
    $bank.innerHTML = `
    <h2>${label}</h2>
    <output></output>
    `;

    const $numbers = numbers.map(NumberInBank);
    $bank.querySelector("output").replaceChildren(...$numbers);

    return $bank;
}


function render(){
    const $app = document.querySelector("#app");
    $app.innerHTML = `
        <h1>Odds or Evens</h1>
        <NumberForm></NumberForm>
        <NumberBank id="bank"></NumberBank>
        <NumberBank id="evens"></NumberBank>
        <NumberBank id="odds"></NumberBank>
        `;

    $app.querySelector("NumberForm").replaceWith(NumberForm());
    $app.querySelector("NumberBank#bank").replaceWith(NumberBank("bank", bank));
    $app.querySelector("NumberBank#odds").replaceWith(NumberBank("odds", odds));
    $app.querySelector("NumberBank#evens").replaceWith(NumberBank("evens", evens));
};

render();
