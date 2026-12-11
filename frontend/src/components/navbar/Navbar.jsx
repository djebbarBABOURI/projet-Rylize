import { useEffect, useState } from 'react';
import { ImProfile } from "react-icons/im";
import { CgProfile } from "react-icons/cg";
import BoutonDeconnexion from "./BoutonDeconnexion.jsx";
import { useAuthContext } from "../../context/UtilisateurAuthContext.jsx";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { AiFillProfile } from "react-icons/ai";
import { MdOutlineSavings, MdOutlineCategory } from "react-icons/md";

// Liens de navigation : une seule définition pour le menu horizontal (grands écrans) et le tiroir (mobile)
const LIENS = [
    { to: "/", libelle: "Accueil", Icone: FaHome, end: true },
    { to: "/budgets", libelle: "Budgets", Icone: MdOutlineSavings },
    { to: "/categories", libelle: "Catégories", Icone: MdOutlineCategory },
    { to: "/profil", libelle: "Profil", Icone: AiFillProfile },
];

const classeLien = ({ isActive }) =>
    `flex items-center py-3 px-4 lg:py-2 font-medium rounded-md transition-colors duration-200 ${isActive ? "bg-blue-500 text-white" : "text-black hover:bg-blue-500 hover:text-white"
    }`;

export const Navbar = () => {
    const { authUtilisateur } = useAuthContext();
    const [mobileNavOpen, setMobileNavOpen] = useState(false);
    const { pathname } = useLocation();

    // Le tiroir se ferme à chaque changement de page...
    useEffect(() => {
        setMobileNavOpen(false);
    }, [pathname]);

    // ... et avec la touche Échap
    useEffect(() => {
        if (!mobileNavOpen) return;
        const surTouche = (e) => e.key === "Escape" && setMobileNavOpen(false);
        window.addEventListener("keydown", surTouche);
        return () => window.removeEventListener("keydown", surTouche);
    }, [mobileNavOpen]);

    return (
        <header className="navbar bg-white text-black px-2 sm:px-4">
            <div className="flex-1 flex items-center gap-1 min-w-0">
                {/* Bouton burger : uniquement quand le menu horizontal n'a pas la place (< 1024px) */}
                <button
                    type="button"
                    onClick={() => setMobileNavOpen(!mobileNavOpen)}
                    className="navbar-burger btn btn-ghost btn-circle text-black lg:hidden"
                    aria-label="Ouvrir le menu"
                    aria-expanded={mobileNavOpen}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M4 6h16M4 12h16M4 18h7" />
                    </svg>
                </button>

                <Link to="/" className="btn btn-ghost px-2" aria-label="Rylize, accueil">
                    <img src="/logo-icon.svg" alt="" className="h-9 w-9 sm:hidden" />
                    <img src="/logo.svg" alt="Rylize" className="hidden sm:block h-9 w-auto" />
                </Link>

                {/* Menu horizontal (≥ 1024px) */}
                {authUtilisateur && (
                    <nav aria-label="Navigation principale" className="hidden lg:block ml-4">
                        <ul className="flex items-center gap-1">
                            {LIENS.map(({ to, libelle, Icone, end }) => (
                                <li key={to}>
                                    <NavLink to={to} end={end} className={classeLien}>
                                        <Icone className="mr-2" />
                                        <span>{libelle}</span>
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>
                )}
            </div>

            <div className="flex-none">
                <div className="dropdown dropdown-end">
                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar" aria-label="Menu du compte">
                        <div className="w-10 rounded-full">
                            {authUtilisateur && authUtilisateur.imgProfil ? (<img src={`${authUtilisateur.imgProfil}`} alt="imag profil" className="rounded-full w-full h-full object-cover border-2 border-blue-500 p-0.5 text-black" />) : (<CgProfile className="w-full h-full text-black" />)}
                        </div>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 max-w-[calc(100vw-1rem)] p-2 shadow text-black">
                        {authUtilisateur ? (
                            <>
                                <li className="inline-flex">
                                    <Link to={'/profil'}>
                                        <ImProfile className="mr-2" />  Profile
                                    </Link>
                                </li>
                                <li><BoutonDeconnexion /></li>
                            </>
                        ) : (
                            <li className="inline-flex">
                                <Link to="/connexion">Connexion</Link>
                                <Link to="/inscription">Inscription</Link>
                            </li>
                        )}

                    </ul>
                </div>
            </div>

            {/* Tiroir de navigation mobile : un clic sur le fond sombre le ferme */}
            {mobileNavOpen && (
                <div
                    className="navbar-menu fixed inset-0 z-50 bg-black/50 lg:hidden"
                    onClick={() => setMobileNavOpen(false)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label="Menu de navigation"
                        className="fixed top-0 left-0 bottom-0 w-4/5 max-w-xs bg-white text-black shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <nav className="relative p-6 h-full overflow-y-auto">
                            <div className="flex flex-col justify-between h-full">
                                {authUtilisateur ? (
                                    <ul className="py-6 mt-4">
                                        {LIENS.map(({ to, libelle, Icone, end }) => (
                                            <li key={to}>
                                                <NavLink to={to} end={end} className={classeLien}>
                                                    <Icone className="mr-2" />
                                                    <span>{libelle}</span>
                                                </NavLink>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <div />
                                )}
                                <div className="flex flex-wrap">
                                    {authUtilisateur ? (
                                        <div className="w-full mb-2">
                                            <div>
                                                <BoutonDeconnexion btnClass="inline-block py-2 px-4 w-full text-sm leading-5 text-coolGray-500 transition-colors duration-200 hover:text-coolGray-900 hover:text-white bg-transparent font-medium text-center rounded-md text-black hover:bg-red-500 cursor-pointer" />
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="w-full">
                                                <div className="inline-block py-2 mb-2 px-4 w-full text-sm leading-5 text-black transition-colors duration-200 hover:bg-green-600 hover:text-white font-medium text-center focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 rounded-md">
                                                    <Link to="/connexion">Connexion</Link>
                                                </div>
                                            </div>
                                            <div className="w-full">
                                                <div className="inline-block py-2 px-4 w-full text-sm leading-5 text-white bg-blue-600 shadow-md transition-colors duration-200 hover:bg-blue-700 font-medium text-center focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 rounded-md">
                                                    <Link to="/inscription">Inscription</Link>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </nav>
                        <button
                            type="button"
                            onClick={() => setMobileNavOpen(false)}
                            className="navbar-close absolute top-3 right-3 btn btn-ghost btn-circle btn-sm"
                            aria-label="Fermer le menu"
                        >
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6.94004 6L11.14 1.80667C11.2656 1.68113 11.3361 1.51087 11.3361 1.33333C11.3361 1.1558 11.2656 0.985537 11.14 0.860002C11.0145 0.734466 10.8442 0.66394 10.6667 0.66394C10.4892 0.66394 10.3189 0.734466 10.1934 0.860002L6.00004 5.06L1.80671 0.860002C1.68117 0.734466 1.51091 0.663941 1.33337 0.663941C1.15584 0.663941 0.985576 0.734466 0.860041 0.860002C0.734505 0.985537 0.66398 1.1558 0.66398 1.33333C0.66398 1.51087 0.734505 1.68113 0.860041 1.80667L5.06004 6L0.860041 10.1933C0.797555 10.2553 0.747959 10.329 0.714113 10.4103C0.680267 10.4915 0.662842 10.5787 0.662842 10.6667C0.662842 10.7547 0.680267 10.8418 0.714113 10.9231C0.747959 11.0043 0.797555 11.078 0.860041 11.14C0.922016 11.2025 0.99575 11.2521 1.07699 11.2859C1.15823 11.3198 1.24537 11.3372 1.33337 11.3372C1.42138 11.3372 1.50852 11.3198 1.58976 11.2859C1.671 11.2521 1.74473 11.2025 1.80671 11.14L6.00004 6.94L10.1934 11.14C10.2554 11.2025 10.3291 11.2521 10.4103 11.2859C10.4916 11.3198 10.5787 11.3372 10.6667 11.3372C10.7547 11.3372 10.8419 11.3198 10.9231 11.2859C11.0043 11.2521 11.0781 11.2025 11.14 11.14C11.2025 11.078 11.2521 11.0043 11.286 10.9231C11.3198 10.8418 11.3372 10.7547 11.3372 10.6667C11.3372 10.5787 11.3198 10.4915 11.286 10.4103C11.2521 10.329 11.2025 10.2553 11.14 10.1933L6.94004 6Z" fill="#556987"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            )}
        </header>
    )
}

export default Navbar;
