/**
 * La intro se ve una vez por sesión y solo al entrar por la portada. El estado
 * vive en `<html data-intro="done">` para que el CSS pueda ocultarla antes del
 * primer pintado, sin esperar a React.
 */
const STORAGE_KEY = "ep-intro";

export const introScript = `(()=>{let skip=location.pathname!=="/"||matchMedia("(prefers-reduced-motion: reduce)").matches;try{skip=skip||sessionStorage.getItem("${STORAGE_KEY}")!==null}catch{}if(skip)document.documentElement.dataset.intro="done"})()`;

export function isIntroDone() {
	return document.documentElement.dataset.intro === "done";
}

export function markIntroDone() {
	document.documentElement.dataset.intro = "done";
	try {
		sessionStorage.setItem(STORAGE_KEY, "1");
	} catch {
		// Sin almacenamiento, la intro se repite al recargar.
	}
}
