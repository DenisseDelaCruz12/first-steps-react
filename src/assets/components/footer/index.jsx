import classes from './footer.module.css'

const year = new Date().getFullYear();

function Footer() {
    return (
        <footer className={classes.footer}>Milagros De la Cruz - {year}</footer>
    )
}

export default Footer;