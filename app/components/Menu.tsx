import Link from "next/link";

export default function Menu() {
    return (
        <nav className="navbar">
            <div className="logo">MeuSite</div>
            <div className="links">
                <Link href="/">Início</Link>
                <Link href="/meusPlanos">Meus Planos</Link>
                <Link href="/sobre">Sobre</Link>
            </div>
        </nav>
    )
}