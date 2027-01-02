"use client";
 
import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Bell, ChevronDown, UserRound, MapPinned, LogOut } from "lucide-react";
import { usePathname } from "next/navigation";
import BrandLogo from "./BrandLogo";
import styles from "./Navbar.module.css";
 
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- close the menu when the route changes.
    setProfileMenuOpen(false);
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then(({ user: currentUser }) => setUser(currentUser))
      .catch(() => setUser(null));
  }, [pathname]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setOpen(false);
    window.location.assign("/landing");
  };
 
  const NAV_LINKS = [
    { name: "My Trips", href: "/my-trips" },
    { name: "Explore Trips", href: "/explore" },
    { name: "Community", href: "/community" },
    { name: "Agencies", href: "/agency-profile" },
    { name: "Support", href: "/support" },
  ];
 
  return (
    <header className={`${styles.header} fixed left-0 top-0 z-50 w-full`}>
      <div className="mx-auto w-full border-t-4 border-t-[#35C2C0] border-b border-[#CFE5E1] bg-[#F5FBFA]/90 px-4 shadow-sm backdrop-blur-xl">
        {/* Top bar */}
        <div className="grid h-[64px] grid-cols-2 items-center px-4 md:h-[70px] md:grid-cols-[1fr_auto_1fr] md:px-6">
          {/* Logo */}
          <div className="flex justify-start">
            <BrandLogo className={`${styles.brand} text-2xl font-bold`} markSize={39} />
          </div>
 
          {/* Center navigation (Desktop only) */}
          <nav className="hidden justify-center gap-3 lg:gap-7 md:flex" aria-label="Main navigation">
            {NAV_LINKS.map(({ name, href }) => {
              const isActive = pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={name}
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`${styles.navLink} ${name === "Agencies" ? "hidden lg:inline-flex" : ""} text-sm font-medium transition ${isActive ? styles.navLinkActive : "text-gray-500 hover:text-[#173F4B]"}`}
                >
                  {name}
                </Link>
              );
            })}
          </nav>
 
          {/* Right actions */}
          <div className="flex items-center justify-end gap-3">
            {/* Desktop buttons */}
            <div className="hidden items-center gap-4 md:flex">
              <button className={`${styles.notification} text-yellow-500 transition hover:text-yellow-600`} aria-label="Notifications">
                <Bell size={20} fill="currentColor" />
              </button>
 
              {user ? (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setProfileMenuOpen((isOpen) => !isOpen)}
                    aria-haspopup="menu"
                    aria-expanded={profileMenuOpen}
                    className={`${styles.profileButton} flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold text-gray-700 transition hover:bg-[#F5FBFA] hover:text-[#173F4B]`}
                  >
                    {user.name}
                    <ChevronDown size={16} className={`transition-transform ${profileMenuOpen ? "rotate-180" : ""}`} />
                  </button>
                  {profileMenuOpen && (
                    <div role="menu" className={`${styles.profileMenu} absolute right-0 top-full mt-2 w-64 overflow-hidden rounded-xl border border-gray-200 bg-white py-2 shadow-xl`}>
                      <div className="border-b border-gray-100 px-4 py-3">
                        <p className="font-semibold text-gray-900">{user.name}</p>
                        <p className="mt-0.5 truncate text-sm text-gray-500">{user.email}</p>
                      </div>
                      <Link href="/user-profile" role="menuitem" onClick={() => setProfileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-[#EAF5F3] hover:text-[#173F4B]">
                        <UserRound size={17} /> My Profile
                      </Link>
                      <Link href="/my-trips" role="menuitem" onClick={() => setProfileMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-[#EAF5F3] hover:text-[#173F4B]">
                        <MapPinned size={17} /> My Trips
                      </Link>
                      <button type="button" role="menuitem" onClick={handleLogout} className="flex w-full items-center gap-3 border-t border-gray-100 px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50">
                        <LogOut size={17} /> Log out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link href="/login-password" className="text-sm font-semibold text-gray-600 transition hover:text-[#173F4B]">Log in</Link>
                  <Link href="/signup-form" className="rounded-none bg-[#173F4B] px-4 py-2 text-sm font-semibold text-white transition duration-200 hover:bg-[#12323E]">Sign Up</Link>
                </>
              )}
            </div>
 
            {/* Mobile menu button */}
            <button
              className={`${styles.menuToggle} text-gray-800 md:hidden`}
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
 
        {/* Mobile dropdown menu */}
        {open && (
          <div className={`${styles.mobilePanel} border-t border-black/10 px-4 py-4 md:hidden`}>
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={pathname === link.href || pathname.startsWith(`${link.href}/`) ? "page" : undefined}
                  className={`${styles.mobileLink} text-sm font-medium text-gray-700 transition hover:text-[#173F4B]`}
                  onClick={() => setOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
 
              {/* Mobile buttons — previously missing entirely */}
              <div className="mt-2 flex flex-col gap-3 border-t border-black/10 pt-4">
                {user ? (
                  <>
                    <Link href="/user-profile" onClick={() => setOpen(false)} className="text-center text-sm font-semibold text-gray-600">My Profile</Link>
                    <button onClick={handleLogout} className="text-center text-sm font-semibold text-gray-600">Log out</button>
                  </>
                ) : (
                  <>
                    <Link href="/login-password" onClick={() => setOpen(false)} className="text-center text-sm font-semibold text-gray-600 transition hover:text-[#173F4B]">Log in</Link>
                    <Link href="/signup-form" onClick={() => setOpen(false)} className="rounded-lg bg-[#173F4B] py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#12323E]">Sign Up</Link>
                  </>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
 
