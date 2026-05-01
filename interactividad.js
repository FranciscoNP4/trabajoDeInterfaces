// A very matcha welcome to you

// What about the cutesy button?
const botonsito = document.getElementById('btnCalcular');

// Can we just talk? (or listen)
botonsito.addEventListener('click', () => {
    // *~. We get the values ofc .~*
    const nombreInput = document.getElementById('nombre');
    let nombre = nombreInput.value;

    // Turn 'em into numbers bc why not?
    const pesoInput = document.getElementById('peso');
    let peso = inputElement.value;
    let pesoNum = Number(peso);

    const alturaInput = document.getElementById('altura');
    let altura = inputElement.value;
    let alturaNum = Number(altura);

    // We're extra like that
    const edadInput = document.getElementById('edad');
    let edad = inputElement.value;
    let edadNum = Number(edad);

    const sexoSelección = document.getElementById('sexo').value;
    const mujer = sexoSelección === 'F';
    const hombre = sexoSelección === 'M';

    // if weight and height have some data (that isn't whitespace duh), we'll gladly calculate
    if( (peso.value.trim().length > 0) && (altura.value.trim().length > 0) ){
        let imc = peso / (altura * altura);
        switch (imc) {
            case imc<18.5: // Bajo peso :C
                document.getElementById('resultado').innerText = `${nombre}, tu Índice de Masa Corporal resultó en ${imc} lo que indica un peso más bajo del que deberías tener. Te recomendamos atender con un nutriólogo para que te oriente en tu camino a la salud y aumentar tu consumo calórico (con alimentos que tengan nutrientes), cuídate porque la desnutrición es igual de peligrosa que estar sobre tu peso sano.`;
                break;
            
            case 18.5<=imc>=24.9: // Peso ideal :D
                document.getElementById('resultado').innerText = `${nombre}, tu Índice de Masa Corporal resultó en ${imc} lo que indica que estás en tu peso ideal, ¡felicidades! Sigue así champ! Igualmente te recomendamos un chequeo para prevenir posibles insuficiencias.`;
                break;

            case 25.0<=imc>=29.9: // Sobrepeso :o
                document.getElementById('resultado').innerText = `${nombre}, tu Índice de Masa Corporal resultó en ${imc} lo que indica que tienes sobrepeso. No te preoupes, al 16% de la población global también le sucede, pero recomendamos que visites a un nutriólogo para que te oriente en tu camino a un peso saludable y una dieta rica en fibra con un poco de actividad física semanal. Lo más importante es tu salud.`;
                break;

            case 30.0<=imc>=34.9: // Obesidad grado I O:
                document.getElementById('resultado').innerText = `${nombre}, tu Índice de Masa Corporal resultó en ${imc} lo que indica que tienes Obesidad de Grado I. Recomendamos fuertemente que visites a un nutriólogo y un médico para que te orienten en tu camino a un peso saludable, así como aumentar tu consumo de frutas, verduras, legumbre y cereales, limitando grasas y azúcares. ¡Ánimo!`;
                break;
             
            case 35.0<=imc>=39.9: // Obesidad grado II :c
                document.getElementById('resultado').innerText = `${nombre}, tu Índice de Masa Corporal resultó en ${imc} lo que indica que tienes Obesidad de Grado II. Por favor visita a un nutriólogo y un endocrinólogo cuando puedas para que te orienten en tu camino a la salud y es importante que consumas más frutas, verduras, legumbres y cereales así como realizar al menos 150 minutos de actividad física a la semana. ¡Tú puedes!`;
                break;
            
            case imc>=40.0: // Obesidad grado III :C
                document.getElementById('resultado').innerText = `${nombre}, tu Índice de Masa Corporal resultó en ${imc} lo que indica que tienes Obesidad de Grado III. Por favor a un nutriólogo y un endocrinólogo lo más pronto posible para que te orienten en tu camino a un peso saludable y una dieta equilibrada limitando grasas y azúcares, así como realizar de 30 a 60 minutos diarios de actividad física consistentemente. ¡Creemos en ti!`;
                break;    
        }
    } 
})
