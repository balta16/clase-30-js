/*
    import/export


    export - Para permitir que otros archivos usen los datos/funciones que contienen el archivo en que se escribe el export
        -> export default 
            -> exporto el valor sin otorgarle un nombre a la variable. Al importar se puede cambiar el nombre
            -> solo puede haber un export default por archivo 
        -> export
            -> exportar valor otorgando nombre a la variable. Al importar tengo que respetar el nombre
            -> puede haber multiples export en un mismo archivo
            -> todos los valores exportados con export se guardan en un objeto plano

    import - Para traer los datos/funciones que fueron exportados
        -> export default
            -> import nombreNuevoDeVariable from [ruta-relativa-al-archivo-js]
        -> export
            -> import {nombreDeVariableDelExport} from [ruta-relativa-al-archivo-js]

*/

export const sumar = (num1, num2) => num1 + num2;

export const restar = (num1, num2) => num1 - num2;

export default function saludar() {
  console.log("hola");
}
