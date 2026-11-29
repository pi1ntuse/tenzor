export default function Header() {
  return (
    <header className="header">
      <a href="#" className="header__logo">
        BARBERSHOP
      </a>
      <nav className="header__nav">
        <a href="#" className="header__link">
          Назад
        </a>
        <a href="#" className="header__link header__link--active">
          Запись
        </a>
      </nav>
    </header>
  );
}
