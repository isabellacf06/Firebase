import { auth } from "./firebase-config.js";
import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";

const inputemail = document.getElementById("email");
const inputpsw = document.getElementById("password");
const btnentrar = document.getElementById("btnlogin");

btnentrar.addEventListener("click", async () => {
    try {
        const credencial = await signInWithEmailAndPassword(
            auth,
            inputemail.value.trim(),
            inputpsw.value
        );
        console.log("Sesión iniciada:", credencial.user.email);

    } catch (error) {

        console.log(error.code);
        console.log(error.message);

    }
});