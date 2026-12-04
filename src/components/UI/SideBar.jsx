import { NavLink, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/works", label: "Works" },
  { to: "/contact", label: "Contact" },
];

const SideBar = () => {
  const location = useLocation();

  return (
    <aside
      className="
        flex flex-row md:flex-col
        h-fit md:h-full
        w-full md:w-[220px]
        shrink-0 gap-6 md:gap-8
        border-b md:border-b-0 md:border-r
        border-border
        px-4 md:px-[30px]
        py-2 md:py-10
        items-center md:items-stretch
      "
    >
      <h1 className="text-md grow items-center md:flex-none md:text-[28px] font-bold leading-5 md:leading-10 text-text-primary">
        Boris Delgadillo
      </h1>

      <div className="flex flex-row md:flex-col gap-3">
        {links.map(({ to, label }) => {
          const active = location.pathname === to;

          return (
            <NavLink
              key={to}
              to={to}
              className={`border-b py-1.5 text-xs md:text-sm transition duration-200 hover:border-accent hover:text-accent ${
                active
                  ? "border-border text-accent"
                  : "border-transparent text-text-secondary"
              }`}
            >
              {label}
            </NavLink>
          );
        })}
      </div>

      <div className="hidden md:block mt-auto">
        <p className="text-sm text-text-subtle">Footer</p>
      </div>
    </aside>
  );
};

export default SideBar;
