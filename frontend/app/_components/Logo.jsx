import Link from "next/link";

const Logo = () => {
  return (
    <Link href={"/"}>
      <div className="flex items-baseline text-base text-slate-100 dark:text-slate-100 md:text-xl lg:text-3xl">
        <h1 className="font-medium">Estadística</h1>
        <h1 className="text-sm">&nbsp;por&nbsp;</h1>
        <h2 className="text-base"> Flavia Pelizardi</h2>
      </div>
    </Link>
  );
};

export default Logo;
