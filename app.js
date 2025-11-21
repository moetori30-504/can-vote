function conversion() {

    let kilometers = parseFloat(document.getElementById("kilometers").value);

    let miles = kilometers / 1.60934

  
    let results = document.getElementById("results");

results.textContent = `miles are ${miles.toFixed(2)}`;

}