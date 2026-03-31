import Header from "../header";
import Content from "../content";
import Footer from "../footer";

import classes from './layout.module.css'

const menu = ['Inicio', 'Servicios', 'Acerca', 'Contacto'];

function Layout(){
    return(
        
      <div className={classes.layout}>
        <Header menu = {menu}/>
        <Content/>
        <Footer/>
    </div>
    
    )
        
}

export default Layout; 