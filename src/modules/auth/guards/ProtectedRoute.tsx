import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../app/providers/AuthProvider';
import { UserRole } from '../../../shared/types';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { user, profile, loading, hasRole } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg-main)]">
        <div className="text-[#C5A056] animate-pulse font-serif text-2xl italic tracking-tighter">
          Vérification des accès...
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  if (allowedRoles && !hasRole(allowedRoles)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg-main)] p-8">
        <div className="max-w-md w-full bg-[var(--color-bg-card)] p-12 rounded-[2.5rem] border border-red-500/20 text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 mx-auto">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-serif italic text-[var(--color-text-main)]">Accès Refusé</h1>
            <p className="text-[10px] uppercase tracking-widest text-red-400 font-black">
              VOTRE RÔLE ({profile?.role}) NE VOUS PERMET PAS D'ACCÉDER À CETTE PAGE
            </p>
          </div>
          <button 
            onClick={() => window.history.back()}
            className="w-full bg-[#C5A056] text-black py-4 rounded-xl text-[10px] font-black uppercase tracking-widest"
          >
            RETOURNER
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
