import classes from './header.module.css'

function Header({menu}) {

    console.log(menu)


    return (
        <header className={classes.header}>
            
            <strong >Logo de la pagina</strong>
            
            <div className={classes.container}>
                {
                menu.map(tabs => (
                    <ul className={classes.ul}>
                        <li>{tabs}</li>
                    </ul>)
                    
                )
            }
            </div>
            
        </header>
        
    )
}

export default Header;