import { useState } from "react";
import { CreditCard01, Headphones01 } from "@untitledui/icons";
import { Link, Outlet, useLocation } from "react-router";
import { ChangeAccount } from "@/components/shared/change-account";
import { API_KEYS } from "@/constants";

export default function AuthenticatedLayout() {
    const [selectedAccount, setSelectedAccount] = useState<string>(API_KEYS[0].value);

    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    const handleAccountChange = (accountId: string) => {
        setSelectedAccount(accountId);
    };

    return (
        <div className="flex h-screen">
            <aside className="w-64 bg-tertiary-300 shadow-lg">
                <div className="p-6">
                    <img src="/secondary-logo.svg" alt="Diga Logo" className="h-auto w-3xl" />
                </div>

                <ChangeAccount items={API_KEYS} selectedAccountId={selectedAccount} onAccountChange={handleAccountChange} />
                <nav className="mt-6 flex flex-col gap-2">
                    <Link
                        to="/subscription"
                        className={`flex items-center gap-x-2 px-6 py-3 hover:bg-quaternary-500 ${
                            isActive("/subscription") ? "bg-quaternary-500 text-accent-color-900" : "text-brand-additional-500"
                        }`}
                    >
                        <CreditCard01 />
                        Suscripción
                    </Link>
                    <Link
                        to="/register-calls"
                        className={`flex items-center gap-x-2 px-6 py-3 hover:bg-quaternary-500 ${
                            isActive("/register-calls") ? "bg-quaternary-500 text-accent-color-900" : "text-brand-additional-500"
                        }`}
                    >
                        <Headphones01 />
                        Registro de llamadas
                    </Link>
                </nav>
            </aside>

            <main className="flex-1 overflow-auto">
                <div className="p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
