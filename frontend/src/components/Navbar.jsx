import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Stethoscope, LogOut, User, Menu, X } from "lucide-react";
import { useState } from "react";

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/symptoms", label: "Symptom Check" },
    { to: "/doctors", label: "Doctors" },
    { to: "/pharmacy", label: "Pharmacy" },
    { to: "/lab", label: "Lab Tests" },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 glass border-b border-[#E5E3DC]">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 py-4">
        <Link to="/" className="flex items-center gap-2 group" data-testid="logo-link">
          <div className="w-9 h-9 rounded-xl bg-[#2D4A22] text-white flex items-center justify-center">
            <Stethoscope className="w-5 h-5" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight">MediConnect</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <NavLink key={l.to} to={l.to}
              data-testid={`nav-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              className={({isActive}) => `text-sm font-medium transition ${isActive ? "text-[#2D4A22]" : "text-[#5C6A5A] hover:text-[#2D4A22]"}`}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link to="/cart" className="relative p-2 rounded-full hover:bg-[#F2EFEB] transition" data-testid="cart-button">
            <ShoppingBag className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#D96C4E] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
          {user ? (
            <div className="hidden md:flex items-center gap-2">
              <button onClick={() => navigate("/dashboard")}
                data-testid="dashboard-button"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#F2EFEB] hover:bg-[#E5E3DC] transition text-sm font-medium">
                <User className="w-4 h-4" /> {user.name.split(" ")[0]}
              </button>
              <button onClick={() => { logout(); navigate("/"); }}
                data-testid="logout-button"
                className="p-2 rounded-full hover:bg-[#F2EFEB] transition" title="Logout">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link to="/login" data-testid="login-link" className="text-sm font-medium px-4 py-2 rounded-full text-[#2D4A22] hover:bg-[#F2EFEB]">Login</Link>
              <Link to="/register" data-testid="register-link" className="text-sm font-semibold px-5 py-2 rounded-full bg-[#2D4A22] text-white hover:bg-[#1E3316] transition">Sign up</Link>
            </div>
          )}
          <button className="md:hidden p-2" onClick={() => setOpen(!open)} data-testid="mobile-menu-toggle">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-3 bg-white border-t border-[#E5E3DC]">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}
              className="py-2 text-sm font-medium text-[#2C3D2A]">{l.label}</NavLink>
          ))}
          {user ? (
            <>
              <NavLink to="/dashboard" onClick={() => setOpen(false)} className="py-2 text-sm font-medium">Dashboard</NavLink>
              <button onClick={() => { logout(); setOpen(false); navigate("/"); }} className="text-left py-2 text-sm text-[#D96C4E]">Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={() => setOpen(false)} className="py-2 text-sm font-medium">Login</NavLink>
              <NavLink to="/register" onClick={() => setOpen(false)} className="py-2 text-sm font-semibold text-[#2D4A22]">Sign up</NavLink>
            </>
          )}
        </div>
      )}
    </header>
  );
};
