/*
    Destructuracion de Objeto
        -> Objetos planos -> {key: value}
        -> Objeto Array -> [value]

*/

// Objeto plano
const persona = {
  nombre: "Pepe",
  apellido: "Garcia",
  edad: 28,
  address: {
    city: "Cordoba",
    country: "Argentina",
    address: "Avenida siempre viva 123",
  },
  familiares: {
    tio: "pepe",
    hermana: "pepa",
  },
};

console.log(persona.nombre);
console.log(persona.apellido);
console.log(persona.edad);

//const html = `Mi nombre es ${persona.nombre} ${persona.apellido}. Tengo ${persona.edad} años. Vivo en ${persona.address}`;

const {
  nombre,
  apellido,
  edad,
  address: { address, city, country },
  familiares: { tio, hermana },
} = persona;

const html = `Mi nombre es ${nombre} ${apellido}. Tengo ${edad} años. Vivo en ${address}`;

console.log(html);
console.log(tio);
console.log(country);

// Objeto Array

const colores = ["rojo", "amarillo", "verde"];
const [, , verde] = colores;
console.log(verde);

// Tuplas -> Array de 2 posiciones

const fnSet = (num) => (tupla[0] = num);

const tupla = [0, fnSet];

const [num, setNum] = tupla;

console.log(num);
setNum(2);
console.log(tupla[0]);
