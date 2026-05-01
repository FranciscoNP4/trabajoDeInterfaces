// A very matcha welcome to you

// Got a secret, can you keep it?
const recomendacion = document.getElementById("recomendacion");
recomendacion.style.display = "none"; // Shh... it's hidden

const error = document.getElementById("error");
error.style.display = "none"; // Shh... it's hidden

/* ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ */

// What about the cutesy button?
const botonsito = document.getElementById('btnCalcular');

// Can we just talk? (or listen)
botonsito.addEventListener('click', () => {
    // *~. We get the values ofc .~*
    const nombreInput = document.getElementById('nombre');
    let nombre = nombreInput.value;

    // Turn 'em into numbers bc why not?
    const pesoInput = document.getElementById('peso');
    let peso = pesoInput.value;
    let pesoNum = Number(peso);

    const alturaInput = document.getElementById('altura');
    let altura = alturaInput.value;
    let alturaNum = Number(altura);

    // We're extra like that
    const edadInput = document.getElementById('edad');
    let edad = edadInput.value;
    let edadNum = Number(edad);

    const sexoSelección = document.getElementById('sexo').value;

    /* ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ */

    // if weight and height don't have data (whitespace doesn't count), aren't over zero or aren't even numbers, we'll show an error
    if (!pesoNum || !alturaNum || pesoNum <= 0 || alturaNum <= 0){
        document.getElementById("error").innerText = `ERROR \n ${nombre}, no. Revisa tu peso y/o altura.`;
        error.style.display = "block"; // Show time!
        resultados.classList.remove("show");
        return;
    } 
    // OR ELSE we'll gladly calculate
    else {
        let imc = peso / (altura * altura);
        imc = imc.toFixed(2); // 2 decimals gurl

        resultados.classList.add("show");
        if (imc < 18.5) { // Bajo peso :C
            document.getElementById("recomendacion").innerText = `${nombre}, \n tu Índice de Masa Corporal resultó en ${imc}. \n Esto indica un peso más bajo del que deberías tener. \n Te recomendamos atender con un nutriólogo para que te oriente en tu camino a la salud y aumentar tu consumo calórico (con alimentos que tengan nutrientes), cuídate porque la desnutrición es igual de peligrosa que estar sobre tu peso sano.`;
            recomendacion.style.display = "block"; // Show time!
        }
        else if (imc <= 24.9) { // Peso ideal :D
            document.getElementById("recomendacion").innerText = `${nombre}, \n tu Índice de Masa Corporal resultó en ${imc}. \n Esto que estás en tu peso ideal, ¡felicidades! Sigue así champ! \n Igualmente te recomendamos un chequeo para prevenir posibles insuficiencias.`;
            recomendacion.style.display = "block"; // Show time!
        }
        else if (imc <= 29.9) { // Sobrepeso :o
            document.getElementById("recomendacion").innerText = `${nombre}, \n tu Índice de Masa Corporal resultó en ${imc}. \n Esto indica que tienes sobrepeso. \n No te preoupes, al 16% de la población global también le sucede, pero recomendamos que visites a un nutriólogo para que te oriente en tu camino a un peso saludable y una dieta rica en fibra con un poco de actividad física semanal. Lo más importante es tu salud.`;
            recomendacion.style.display = "block"; // Show time!
        } 
        else if (imc <= 34.9) { // Obesidad grado I O:
                document.getElementById("recomendacion").innerText = `${nombre}, \n tu Índice de Masa Corporal resultó en ${imc}. \n Esto indica que tienes Obesidad de Grado I. \n Recomendamos fuertemente que visites a un nutriólogo y un médico para que te orienten en tu camino a un peso saludable, así como aumentar tu consumo de frutas, verduras, legumbre y cereales, limitando grasas y azúcares. ¡Ánimo!`;
                recomendacion.style.display = "block"; // Show time!
        } else if (imc <= 39.9) { // Obesidad grado II :c
                document.getElementById("recomendacion").innerText = `${nombre}, \n tu Índice de Masa Corporal resultó en ${imc}. \n Esto indica que tienes Obesidad de Grado II. \n Por favor visita a un nutriólogo y un endocrinólogo cuando puedas para que te orienten en tu camino a la salud y es importante que consumas más frutas, verduras, legumbres y cereales así como realizar al menos 150 minutos de actividad física a la semana. ¡Tú puedes!`;
                recomendacion.style.display = "block"; // Show time!
        }            
        else { // Obesidad grado III :C
                document.getElementById("recomendacion").innerText = `${nombre}, \n tu Índice de Masa Corporal resultó en ${imc}. \n Esto indica que tienes Obesidad de Grado III. \n Por favor a un nutriólogo y un endocrinólogo lo más pronto posible para que te orienten en tu camino a un peso saludable y una dieta equilibrada limitando grasas y azúcares, así como realizar de 30 a 60 minutos diarios de actividad física consistentemente. ¡Creemos en ti!`;
                recomendacion.style.display = "block"; // Show time!   
        }

        // KITTY GIRLIE OR BOY
        const kittyImg = document.getElementById("kittyImg");
        if (sexoSelección === "F") {
        kittyImg.src = "https://i.pinimg.com/236x/6b/5c/54/6b5c5461d8b36614322d4b4e7d4cc971.jpg"; // girl kitty
        } else {
        kittyImg.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUwtKNIEP5Tz_ypHUj6etC2QDHlWXNTum4lA&s"; // boy kitty
        }

        resultados.classList.add("show");
    } 
})
