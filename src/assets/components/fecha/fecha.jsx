import classes from './fecha.module.css';

const diaDeLaSemana = new Date().getDay();
const horaActual = new Date().getHours();
const reloj = new Date().toLocaleTimeString();

function Fecha(){
    return(
            <div className={classes.fecha}>
            <h2>Son las {reloj}</h2>

            {horaActual < 12 ? <h2>Buenos dias</h2>:  horaActual < 18 ? <h2>Buenas tardes</h2> : <h2>Buenas noches</h2>}

            

            {diaDeLaSemana === 0 || diaDeLaSemana === 6 ? <h2>Yay! Feliz fin de semana</h2>:<h2>Feliz dia de semana</h2>}
            </div>
            
    )
}

export default Fecha;