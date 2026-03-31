import Fecha from '../fecha/fecha';
import classes from './content.module.css';


function Content() {

    return(
        <main className={classes.content}>

            <h1 className={classes.h1}>Welcome</h1>

            <p className={classes.p}>Bienvenido/a a nuestra plataforma, un espacio diseñado para brindarte una experiencia moderna, rápida y fácil de usar. Aquí podrás explorar contenido, interactuar con nuestras funcionalidades y descubrir todo lo que hemos creado pensando en ti. Gracias por visitarnos y ser parte de este proyecto.</p>

            <Fecha/>

        </main>
    )
}

export default Content;