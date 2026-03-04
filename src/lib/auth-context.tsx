"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type User = {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    role?: "admin" | "user";
};

type AuthContextType = {
    user: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
    register: (name: string, email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
    logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const stored = localStorage.getItem("dataworlddojo_user");
        if (stored) {
            try { setUser(JSON.parse(stored)); } catch { /* ignore */ }
        }
        setLoading(false);
    }, []);

    const login = async (email: string, password: string) => {
        // Hardcoded admin bypass
        if (email === "admin@dataworlddojo.com" && password === "admin") {
            const adminUser: User = { id: "admin-1", name: "Admin", email: "admin@dataworlddojo.com", role: "admin" };
            setUser(adminUser);
            localStorage.setItem("dataworlddojo_user", JSON.stringify(adminUser));
            return { ok: true };
        }

        // Check registered users in localStorage
        const users = JSON.parse(localStorage.getItem("dataworlddojo_users") || "[]");
        const found = users.find((u: any) => u.email === email && u.password === password);
        if (!found) return { ok: false, error: "Invalid email or password" };
        const userData: User = { id: found.id, name: found.name, email: found.email, role: "user" };
        setUser(userData);
        localStorage.setItem("dataworlddojo_user", JSON.stringify(userData));
        return { ok: true };
    };

    const register = async (name: string, email: string, password: string) => {
        const users = JSON.parse(localStorage.getItem("dataworlddojo_users") || "[]");
        if (users.find((u: any) => u.email === email)) {
            return { ok: false, error: "Email already registered" };
        }
        const newUser = { id: crypto.randomUUID(), name, email, password, role: "user" };
        users.push(newUser);
        localStorage.setItem("dataworlddojo_users", JSON.stringify(users));
        const userData: User = { id: newUser.id, name, email, role: "user" };
        setUser(userData);
        localStorage.setItem("dataworlddojo_user", JSON.stringify(userData));
        return { ok: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("dataworlddojo_user");
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
}
