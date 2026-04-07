import React from 'react'
import { navbarStyles } from "../assets/dummyStyles.js"
import { Clock } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
    // eslint-disable-next-line no-unused-vars
    const [open, setOpen] = React.useState(false);
    const location = useLocation();
    // eslint-disable-next-line no-unused-vars
    const navigate = useNavigate();
    const [Active, setActive] = React.useState(location.pathname || "/");
    const HandleNavClick = (href) => {
        setActive(href);
        setOpen(false);
    }
  return (
    <header className={navbarStyles.header}>
        <nav className={navbarStyles.nav} role="navigation">
            <div className={navbarStyles.container}>
                {/* logo */}
                <div className={navbarStyles.brandContainer}>
                    <Link to="/" onClick={() => HandleNavClick("/")} className={navbarStyles.logoLink}>
                        <div className={navbarStyles.logoContainer}>
                            <Clock className={navbarStyles.logoIcon} />
                        </div>
                        <span style={navbarStyles.logoTextStyle} className={navbarStyles.logoText}>
                            ChronoElite
                        </span>
                    </Link>
                </div>
            </div>
        </nav>

    </header>
  )
}

export default Navbar