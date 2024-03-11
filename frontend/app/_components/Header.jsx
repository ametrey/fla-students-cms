import Logo from "./Logo";
import NavBar from "./NavBar";

const Header = () => {
  return (
    <header className="flex items-baseline justify-around space-x-8 bg-emerald-700 pb-2 dark:bg-slate-950">
      <Logo />
      <NavBar />
    </header>
  );
};

export default Header;
