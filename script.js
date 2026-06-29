let edad= prompt("Cuantos Años tienes?");

edad = Number(edad);

if (edad < 13) {
    alert("Eres un niño, no puedes votar");
}else if (edad <= 17) {
    alert("Eres un adolescente, no puedes votar");
}
else {
    alert("Eres un adulto, puedes votar");
}