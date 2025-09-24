function Eventos(){
    
    function mostrarMensaje(){
        console.log('Hola hicisti click')
    }

    function tomarDatos(e){
        console.log(e.target.value)
    }

    function enviarDatos(){
        alert('los datos fueron enviados')
    }

    function pasarMouse(){
        console.log('usted paso el mouse por el h2')
    }
    function presionotecla(e){
        console.log("tecla presionada",e.key)
    }

    return(
        <div>
           <h2>Eventos en react</h2>
           <p>Evento click</p>
           <button onClick={mostrarMensaje}>Haz click aqui</button>

           <p>Evento onChange</p>
           <input type="text" placeholder="Escribi tu nombre" onChange={tomarDatos} />


           <p>Evento Submit</p>
           <form onSubmit={enviarDatos}>
                <input type="email" placeholder="ingrese email" />
                <button type="submit">Enviar</button>
           </form>

           <p>Evento Mouse Over</p>

           <h1 onMouseOver={pasarMouse}>pasa el mouse</h1>

           <p>Evento KeyDwon</p>
           <input type="text" placeholder="Presiona una tecla" onKeyDown={presionotecla} />
        </div>
    )
}

export default Eventos

/*
Ejercicio 1: Hola React

Crea un botón que al hacer click muestre un alert("Hola desde React!").

👉 Objetivo: entender cómo usar onClick con una función.

Ejercicio 2: Mostrar datos personales

Crea un botón que al hacer click muestre un alert con tus datos personales (ejemplo: "Nombre: Ana, Edad: 20, País: Argentina").

👉 Objetivo: usar onClick para mostrar información.

Ejercicio 3: Mensaje en consola

Crea un botón que al hacer click ejecute console.log("Ejecutando desde React con onClick").

Revisar en la consola del navegador si aparece el mensaje.

👉 Objetivo: practicar debugging con eventos.

Ejercicio 4: Varios botones

Crea 3 botones: "Rojo", "Azul", "Verde".

Cada botón debe mostrar un alert con el color que tiene escrito.

👉 Objetivo: ver que cada onClick puede ejecutar algo diferente.

Ejercicio 5: Click y doble click

Crea un botón que al hacer click muestre un alert("Click simple").

Y al hacer doble click muestre un alert("Doble click detectado").

👉 Objetivo: mostrar que hay diferentes tipos de eventos de mouse.

Ejercicio 6: Mensaje secreto

Muestra un párrafo que diga "Haz click en el botón para revelar el mensaje".

Crea un botón que al hacer click muestre un alert("El mensaje secreto es: ¡Sigue practicando!").

👉 Objetivo: reforzar la relación entre elementos de la interfaz y los eventos.
*/ 