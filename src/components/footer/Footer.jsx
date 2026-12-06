import logoWhite from '../../assets/logo_wh.webp';
import './Footer.scss'

function Footer() {
    return (
        <footer>
            <img src={logoWhite} alt="Kasa logo" />
            <p>&copy; 2020 Kasa. All rights reserved.</p>
        </footer>
    );
}

export default Footer;