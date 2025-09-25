import { Link, NavLink } from 'react-router-dom';
import css from './Header.module.css';
import clsx from 'clsx';
import Button from '../UI/Button/Button';
const Header = () => {
  const linkActive = ({ isActive }: any) => {
    return clsx(css.link, isActive && css.active);
  };
  return (
    <>
      <div className={css.wrapper}>
        <Link to={'/'} className={css.logo}>
          SoJaneB
        </Link>

        <nav className={css.nav}>
          <NavLink className={linkActive} to={'/'}>
            Головна
          </NavLink>
          <NavLink className={linkActive} to={'/about'}>
            Про Нас
          </NavLink>
          <NavLink className={linkActive} to={'/reviews'}>
            Відгуки
          </NavLink>
          <NavLink className={linkActive} to={'/courses'}>
            Курси
          </NavLink>
        </nav>
        <Button className={css.btn}>Реєстрація/Вхід</Button>
      </div>
    </>
  );
};

export default Header;
