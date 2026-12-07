import { Dot } from 'lucide-react';
import { NavLink } from 'react-router-dom';

function DashboardLayout({ children }) {
  const navItems = [
    { name: 'The Daily Brief', path: '/dashboard' },
    { name: 'Projects Register', path: '/projects' },
    { name: 'Register of Duties', path: '/tasks' },
    { name: 'The Editorial Board', path: '/team' },
  ];

  return (
    <div className="newsprint-desk min-h-screen bg-[#e9e5dc] p-4 md:p-8">
      <div className="rounded-4xl newspaper-paper mx-auto max-w-7xl p-2 md:p-4">

        <header className="border-b-4 border-double border-[#25231f] px-6 py-5">
          <p className="headline text-3xl font-bold">
            The Workspace Gazette
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.25em] flex items-center">
            The Editorial Office <Dot/> Est. 2026
          </p>
        </header>

        <nav className="flex flex-wrap gap-6 border-b border-[#aaa397] px-6 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-xs uppercase tracking-widest ${
                  isActive
                    ? 'font-bold underline underline-offset-4'
                    : 'text-[#625e56] hover:text-black'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

          <NavLink
            to="/"
            className="text-xs uppercase tracking-widest text-[#625e56] hover:text-black"
          >
            Return to Front Page
          </NavLink>
        </nav>

        <main className="p-6 md:p-10">
          {children}
        </main>

        <footer className="border-t border-[#aaa397] px-6 py-4 text-center text-[10px] uppercase tracking-widest">
          Conducting business with considerable distinction.
        </footer>

      </div>
    </div>
  );
}

export default DashboardLayout;