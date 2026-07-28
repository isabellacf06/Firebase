const ruta = document.getElementById('profesion');
console.log('Bienvenido')

function saludar()
{
    alert('Hola a todo, bienvenidos')
}

function cambiar_nombre()
{
    document.getElementById('cambiar').innerHTML='Ing Jheffrey Cruz';
}

function cambiar_profesion(){
    let ruta = document.getElementById('profesion');
    if(ruta.innerHTML=='Desarrollador web'){
        ruta.innerHTML='Ingeniero en sistemas'
    }else{
        ruta.innerHTML='Desarrollador web'
    }
}