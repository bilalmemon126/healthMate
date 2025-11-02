import { Menu } from 'lucide-react';
import React, { useState } from 'react'
import { NavLink } from 'react-router-dom';

function Header() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <header className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                <div className="flex items-center gap-2">
                    <h1 className="text-xl font-bold text-accent">
                        HealthMate
                    </h1>
                </div>

                <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
                    <NavLink to={"/"} className="hover:text-accent transition">Home</NavLink>
                    <NavLink to={"/"} className="hover:text-accent transition">Features</NavLink>
                    <NavLink to={"/"} className="hover:text-accent transition">How It Works</NavLink>
                    <NavLink to={"/"} className="hover:text-accent transition">Privacy</NavLink>
                    <NavLink to={"/"} className="hover:text-accent transition">Contact</NavLink>
                </nav>

                <div className="hidden md:flex gap-4">
                    <NavLink to={"/login"}>
                        <button className="border border-accent text-accent px-4 py-2 rounded-lg hover:bg-bg-light transition">
                            Login
                        </button>
                    </NavLink>

                    <NavLink to={"/register"}>
                        <button className="bg-accent text-white px-4 py-2 rounded-lg hover:bg-accent transition">
                            Sign Up
                        </button>
                    </NavLink>
                </div>

                <button onClick={toggleMenu} className="md:hidden text-gray-700">
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {isOpen && (
                <div className="md:hidden bg-white shadow-lg border-t border-gray-100">
                    <nav className="flex flex-col items-center py-4 space-y-4 text-gray-700 font-medium">
                        <a href="#home" onClick={toggleMenu} className="hover:text-accent">Home</a>
                        <a href="#features" onClick={toggleMenu} className="hover:text-accent">Features</a>
                        <a href="#how-it-works" onClick={toggleMenu} className="hover:text-accent">How It Works</a>
                        <a href="#privacy" onClick={toggleMenu} className="hover:text-accent">Privacy</a>
                        <a href="#contact" onClick={toggleMenu} className="hover:text-accent">Contact</a>
                        <div className="flex gap-3">
                            <NavLink to={"/login"}>
                                <button className="border border-accent text-accent px-4 py-2 rounded-lg hover:bg-accent">
                                    Login
                                </button>
                            </NavLink>

                            <NavLink to={"/register"}>
                                <button className="bg-accent text-white px-4 py-2 rounded-lg hover:bg-accent">
                                    Sign Up
                                </button>
                            </NavLink>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );

}

export default Header