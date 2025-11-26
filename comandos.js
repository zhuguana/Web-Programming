function logout() {
    let textoMostrado = "Cerrar sesión" 
    if (window.confirm (textoMostrado) == true) {
        sessionStorage.setItem("login valido", false);
        window.location.href = "practica1-1.html"
    }
}

function calificar(exp) {
    let puntuacion = document.getElementById("puntuacion"+exp).value;
    let path = "star"+puntuacion+".jpg";
    document.getElementById("imgPuntuacion"+exp).src = path;

    let comentario = document.getElementById("comentario"+exp).value;
    let comentariosPrevios = document.getElementById("comentarios"+exp).innerHTML;
    document.getElementById("comentarios"+exp).innerHTML = comentariosPrevios + "<br>" + comentario;
}

function validar() {
    let patronNombre = /^[a-zA-Z\s]{3,}$/;
    let patronPassword = /^[A-Z].{6}[0-9]$/;

    let enviar = true;
    let nombre = document.getElementById("nombre").value;
    let apellidos = document.getElementById("apellidos").value;
    let login = document.getElementById("loginR").value;
    let password = document.getElementById("passwordR").value;

    if (patronNombre.test(nombre) == false) {
        enviar = false
        window.alert ("El nombre no es válido")
    } else if (patronNombre.test(apellidos) == false) {
        enviar = false
        window.alert ("El apellido no es válido")
    } else if (patronNombre.test(login) == false) {
        enviar = false
        window.alert ("El usuario no es válido")
    } else if (patronPassword.test(password) == false) {
        enviar = false
        window.alert ("La contraseña no es válida, debe estar compuesta por una mayúscula, seis carácteres y un número")
    }

    if (enviar) {
        registrar();
    }

    return enviar;
}

function cambiarImagen(input) {
    let reader = new FileReader();
    reader.onload = function(evento) {
        let imagen = document.getElementById("avatar");
        imagen.src = evento.target.result;
        sessionStorage.setItem ("perfil", evento.target.result);
    }
    reader.readAsDataURL (input.files[0]);
}

function guardarUser() {
    let usuario = document.getElementById ("loginR").value;
    sessionStorage.setItem ("user", usuario);
}

function cargarDatos() {
    let imagenPerfil = sessionStorage.getItem("perfil");
    let nickname = sessionStorage.getItem("user");
    if (sessionStorage.getItem("login valido")=="false" || sessionStorage.getItem("login valido")==null) {
        window.alert ("No se ha recuperado ningún usuario");
    } else {
        window.alert ("Cargando usuario desde sessionStorage");
        let elementoImagen = document.getElementById("avatar");
        elementoImagen.src = imagenPerfil;
        let elementoLogin = document.getElementById("loginR");
        elementoLogin.innerText = nickname;
    }
}

var contador = 1;

function comprueba() {
    if(contador > 5){
        contador = 1;
    } else if(contador < 1){
        contador = 5;
    }
};

function incrementa() {
    contador = contador + 1;
    comprueba()
    document.getElementById("imgcarrusel").src = "img" + contador + ".jpg";
}

function decrementa() {
    contador = contador - 1;
    comprueba();
    document.getElementById("imgcarrusel").src = "img" + contador + ".jpg";
};

setInterval(function() {
    contador = contador + 1;
    comprueba();
    document.getElementById("imgcarrusel").src = "img" + contador + ".jpg";
}, 2000);

function registrar() {
    let usuarios = JSON.parse(sessionStorage.getItem("usuarios"));
    if (usuarios == null) {
        usuarios = [];
    }
    let usuario = {
        login: document.getElementById("loginR").value,
        password: document.getElementById("passwordR").value
    };

    usuarios.push(usuario);
    sessionStorage.setItem("usuarios", JSON.stringify(usuarios))

    sessionStorage.setItem("login valido", true);
    window.location.href = "practica1-3.html"
}

function acceder() {
    let usuarios = JSON.parse(sessionStorage.getItem("usuarios"));
    if (usuarios != null) {
        let loginL = document.getElementById("loginL").value;
        let passwordL = document.getElementById("passwordL").value;
        let i=0; 
        let encontrado = false;
        while ((i<usuarios.length) && (!encontrado)) {
            let login = usuarios[i].login;
            let password = usuarios[i].password;
            if ((login==loginL) && (password==passwordL)) {
                encontrado = true;
                break;
            }
            i++;
        }
        if (encontrado) {
            sessionStorage.setItem("login valido", true)
            window.location.href = "practica1-3.html"
        }
    }
}

function ocultarExperiencias() {
    let coleccionHiddens = document.getElementsByTagName("input");
	for (let i = 0; i < coleccionHiddens.length; i++) {
		if (coleccionHiddens[i].type == "hidden") {
			coleccionHiddens[i].parentElement.style.display = "none";			
		}
	}
}

function buscarExperiencias() {
    ocultarExperiencias()
    let experienciaBuscada = document.getElementById("busqueda").value.toLowerCase();
	let regex = new RegExp('^.*' + experienciaBuscada + '.*$');
    let coleccionChecks = document.getElementsByClassName("checkbox");
	for (let j = 0; j < coleccionChecks.length; j++) {
		if (coleccionChecks[j].checked) {
			let coleccionHiddensCategoria = document.getElementsByClassName(coleccionChecks[j].id);
			for (let i = 0; i < coleccionHiddensCategoria.length; i++) {
				if (regex.test(coleccionHiddensCategoria[i].value)){
					coleccionHiddensCategoria[i].parentElement.style.display = "block";
				}
			}
		}
	}
}

function abrirPagina() {
    ocultarExperiencias();
    cargarDatos();

}

let resenasRoma = {
    totalResenas: 0,
    puntuacionAcumulada: 0,
    puntuacionMedia: 0,
    comentarios: []
};

let resenasCrucero = {
    totalResenas: 0,
    puntuacionAcumulada: 0,
    puntuacionMedia: 0,
    comentarios: []
};

let resenasMachu = {
    totalResenas: 0,
    puntuacionAcumulada: 0,
    puntuacionMedia: 0,
    comentarios: []
};

function anadeComentarioRoma(user, comentario, puntuacion) {
    let nuevoComentario = {
        user: user,
        comentario: comentario,
        puntuacion: puntuacion
    };
    
    resenasRoma.comentarios.push(nuevoComentario);
    resenasRoma.totalResenas++;
    resenasRoma.puntuacionAcumulada += puntuacion;
    resenasRoma.puntuacionMedia = resenasRoma.puntuacionAcumulada / resenasRoma.totalResenas;
}

function anadeComentarioCrucero(user, comentario, puntuacion) {
    let nuevoComentario = {
        user: user,
        comentario: comentario,
        puntuacion: puntuacion
    };
    
    resenasCrucero.comentarios.push(nuevoComentario);
    resenasCrucero.totalResenas++;
    resenasCrucero.puntuacionAcumulada += puntuacion;
    resenasCrucero.puntuacionMedia = resenasCrucero.puntuacionAcumulada / resenasCrucero.totalResenas;
}

function anadeComentarioMachu(user, comentario, puntuacion) {
    let nuevoComentario = {
        user: user,
        comentario: comentario,
        puntuacion: puntuacion
    };
    
    resenasMachu.comentarios.push(nuevoComentario);
    resenasMachu.totalResenas++;
    resenasMachu.puntuacionAcumulada += puntuacion;
    resenasMachu.puntuacionMedia = resenasMachu.puntuacionAcumulada / resenasMachu.totalResenas;
}

function calificarRoma(exp) {
    let puntuacion = Number(document.getElementById("puntuacion" + exp).value);
    let comentario = document.getElementById("comentario" + exp).value;
    
    anadeComentarioRoma("Usuario", comentario, puntuacion);
    
    let puntuacionMediaRedondeada = Math.round(resenasRoma.puntuacionMedia); // para el redondeo 
    let path = "star" + puntuacionMediaRedondeada + ".jpg";
    document.getElementById("imgPuntuacion" + exp).src = path;

    let comentariosPrevios = document.getElementById("comentarios" + exp).innerHTML;
    document.getElementById("comentarios" + exp).innerHTML = comentariosPrevios + "<br>" + comentario;
}

function calificarCrucero(exp) {
    let puntuacion = Number(document.getElementById("puntuacion" + exp).value);
    let comentario = document.getElementById("comentario" + exp).value;
    
    anadeComentarioCrucero("Usuario", comentario, puntuacion);
    
    let puntuacionMediaRedondeada = Math.round(resenasCrucero.puntuacionMedia); // para el redondeo 
    let path = "star" + puntuacionMediaRedondeada + ".jpg";
    document.getElementById("imgPuntuacion" + exp).src = path;

    let comentariosPrevios = document.getElementById("comentarios" + exp).innerHTML;
    document.getElementById("comentarios" + exp).innerHTML = comentariosPrevios + "<br>" + comentario;
}

function calificarMachu(exp) {
    let puntuacion = Number(document.getElementById("puntuacion" + exp).value);
    let comentario = document.getElementById("comentario" + exp).value;
    
    anadeComentarioMachu("Usuario", comentario, puntuacion);
    
    let puntuacionMediaRedondeada = Math.round(resenasMachu.puntuacionMedia); // para el redondeo 
    let path = "star" + puntuacionMediaRedondeada + ".jpg";
    document.getElementById("imgPuntuacion" + exp).src = path;

    let comentariosPrevios = document.getElementById("comentarios" + exp).innerHTML;
    document.getElementById("comentarios" + exp).innerHTML = comentariosPrevios + "<br>" + comentario;
}