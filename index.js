/*
console.log("metodo tiene " + metodo); // Prueba de get 
console.log("ruta tiene " + ruta);   // Prueba de que es */
///////////////////////////////////////////////////////////////////////
/*
/// Prueba de consola con colores 
// index.js
///  node index.js blanco 
//  node index.js rosa

const args = process.argv.slice(2);
const color = args[0]; // El primer argumento es el color

// De acuerdo al color, mostrar un mensaje específico
if (color === 'blanco') {
    console.log("Este es un color claro. ¡Excelente, lo podemos vender!");
} else if (color === 'negro') {
    console.log("Esto es oscuro y no lo podemos vender.");
} else {
    console.log("Color no reconocido en nuestro inventario.");
}
*/
///////////////////////////////////////////////////////////
console.log("process.argv: tiene esto antes de iniciar el programa", process.argv);
    const args = process.argv.slice(2);
    const [verbo, ruta] = args;

async function ejecutarAccion()  {
    if (verbo === 'GET') {
            try {
            /// Se arma la ruta con el pamametro ingresado por consola  

                console.log( "el valor de verbo es:", verbo,"El valor de ruta es:",ruta );

                const url = `https://fakestoreapi.com/${ruta}`;
                console.log(`Buscando en: ${url}...`);
                if (ruta == 'products' || ruta.includes('products/'))
                    {
                        //// Fetch hace cualquier peticion de HTTP no solo GET             
                        const respuesta =  await fetch(url);
                         console.log("respuesta:es esto ", respuesta);
                        //// formatea la respuesta a JSON para que sea legible
                        const datos = await respuesta.json();
                        
                        console.log("--- RESULTADO ---");
                        console.log(datos);
                        /// Validamos si la ruta es algo de productos o parecido sino mostramos un mensaje de error
                        }   else {
                        console.log("Ruta no válida. Ingresa una ruta válida como 'products' o 'products/1'.");
                        }
            } catch (error) {
                console.log("Error al conectar con la API: en GET", error);
            }

        } 
    if (verbo === 'POST') {
            try {
            /// Se arma la ruta con el pamametro ingresado por consola  

               const [verbo, ruta, titulo, precio, categoria] = process.argv.slice(2);
               console.log("El valor de ruta es:", ruta, "titulo es:", titulo, "precio es:", precio, "categoria es:", categoria   );

            // se arma el objeto respetando los nombres que espera la API para que no falle  
            const nuevoProducto = {
                title: titulo,
                price: parseFloat(precio), 
                category: categoria,
                description: 'Producto creado desde consola', 
                image: 'https://algo.jpg'                 
                };

               const config = {
                method: 'POST',/// se especifica el verbo  que se va a usar con el GET no es necesario  
                 headers: {
                    'Content-Type': 'application/json' // se Avisa que es un JSON  
                }
        };

                // Se arma la ruta con el pamametro ingresado por consola
                const url = `https://fakestoreapi.com/${ruta}`;
                console.log(`Buscando en: ${url}...`);
               
                         //// Fetch hace cualquier peticion de HTTP no solo GET             
                         const respuesta =  await fetch(url, config);
                        console.log("respuesta:es esto ", respuesta);
                        //// formatea la respuesta a JSON para que sea legible
                         const datos = await respuesta.json();
                        
                       console.log("--- PRODUCTO CREADO ---");
                        console.log(datos);
                        /// Validamos si la ruta es algo de productos o parecido sino mostramos un mensaje de error
                         
            } catch (error) {
                console.log("Error al conectar con la API: en POST", error);
            }
        } 
  if (verbo === 'DELETE') {
            try {

            const [verbo, ruta] = process.argv.slice(2);
            console.log("El valor de ruta es:", ruta);

               const config = {
                method: 'DELETE'
             };

            /// Se arma la ruta con el pamametro ingresado por consola  
               const url = `https://fakestoreapi.com/${ruta}`;
                console.log(`Buscando en: ${url}...`);
               
                         //// Fetch hace cualquier peticion de HTTP no solo GET             
                         const respuesta =  await fetch(url, config);
                        console.log("respuesta:es esto ", respuesta);
                        //// formatea la respuesta a JSON para que sea legible
                        const datos = await respuesta.json();
                        
                       console.log("--- PRODUCTO ELIMINADO ---");
                        console.log(datos);
                        /// Validamos si la ruta es algo de productos o parecido sino mostramos un mensaje de error
                         
            } catch (error) {
                console.log("Error al conectar con la API: en DELETE", error);
            }
        } 


}

//Ejecutamos la función de acuerdo al verbo que se ingreso 
ejecutarAccion();   