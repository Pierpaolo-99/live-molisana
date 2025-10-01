
export default function Header() {

    return (
        <header style={{ textAlign: "center" }}>
            <img src="/img/logo.png" alt="" />
            <nav id="menu">
                <ul>
                    <li><a className="active" href="">Home</a></li>
                    <li><a href="">Prodotti</a></li>
                    <li><a href="">Chi siamo</a></li>
                    <li><a href="">Contatti</a></li>
                </ul>
            </nav>

        </header>
    )
}