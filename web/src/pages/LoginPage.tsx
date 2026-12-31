import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Atom,
  Eye,
  EyeOff,
  Github,
  Loader2,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { useAuth } from '../context/AuthContext';
import { useQuantumLab } from '../context/QuantumLabContext';

type AuthViewMode = 'login' | 'signup' | 'forgot';

interface LoginPageProps {
  initialMode?: 'login' | 'signup';
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getPasswordStrength(pw: string): {
  score: number;
  label: string;
  color: string;
} {
  if (!pw) return { score: 0, label: '', color: 'bg-white/10' };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;

  if (score <= 1) return { score: 1, label: 'Weak', color: 'bg-rose-400' };
  if (score === 2) return { score: 2, label: 'Fair', color: 'bg-amber-400' };
  if (score === 3) return { score: 3, label: 'Good', color: 'bg-[#00f0ff]' };
  return { score: 4, label: 'Strong', color: 'bg-emerald-400' };
}

export const LoginPage: React.FC<LoginPageProps> = ({ initialMode = 'login' }) => {
  const navigate = useNavigate();
  const { login, signup, loginWithOAuth, continueAsGuest, isAuthenticated } = useAuth();
  const { reducedMotion } = useQuantumLab();

  const [mode, setMode] = useState<AuthViewMode>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [touched, setTouched] = useState<{
    name?: boolean;
    email?: boolean;
    password?: boolean;
    confirm?: boolean;
  }>({});
  const [submitting, setSubmitting] = useState<'email' | 'github' | 'google' | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);

  useEffect(() => {
    setMode(initialMode);
    setServerError(null);
    setResetSent(false);
  }, [initialMode]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/simulator', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const errors = useMemo(() => {
    const errs: Record<string, string> = {};
    if (mode === 'signup' && name.trim().length < 2) {
      errs.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (mode !== 'forgot' && password.length < 8) {
      errs.password = 'Password must be at least 8 characters.';
    }
    if (mode === 'signup' && confirmPassword !== password) {
      errs.confirm = 'Passwords do not match.';
    }
    return errs;
  }, [mode, name, email, password, confirmPassword]);

  const strength = useMemo(() => getPasswordStrength(password), [password]);

  const switchMode = (next: AuthViewMode) => {
    setMode(next);
    setServerError(null);
    setResetSent(false);
    setTouched({});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setTouched({ name: true, email: true, password: true, confirm: true });

    if (Object.keys(errors).length > 0) return;

    setSubmitting('email');
    try {
      if (mode === 'forgot') {
        // TODO: Connect to backend / Firebase / Auth0 sendPasswordResetEmail
        await new Promise((r) => setTimeout(r, 600));
        setResetSent(true);
      } else if (mode === 'login') {
        await login(email, password, rememberMe);
        navigate('/simulator');
      } else {
        await signup(name, email, password, rememberMe);
        navigate('/simulator');
      }
    } catch {
      setServerError('Authentication failed. Please check your credentials and try again.');
    } finally {
      setSubmitting(null);
    }
  };

  const handleOAuth = async (provider: 'github' | 'google') => {
    setServerError(null);
    setSubmitting(provider);
    try {
      await loginWithOAuth(provider);
      navigate('/simulator');
    } catch {
      setServerError(`Could not sign in with ${provider === 'github' ? 'GitHub' : 'Google'}.`);
    } finally {
      setSubmitting(null);
    }
  };

  const handleGuest = () => {
    continueAsGuest();
    navigate('/simulator');
  };

  return (
    <PageTransition className="min-h-screen pt-24 pb-12 px-4 sm:px-8 max-w-6xl mx-auto relative">
      {/* Subtle dimmed scrim on mobile/tablet so centered card stays high-contrast */}
      <div
        className="fixed inset-0 bg-[#05070f]/45 lg:bg-transparent pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[calc(100vh-9rem)]">
        {/* Left half reserved for the 3D Bloch sphere on desktop */}
        <div className="hidden lg:flex lg:col-span-6 flex-col justify-end pointer-events-none" />

        {/* Right half (or centered on mobile/tablet) Frosted Glass Auth Card */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-end">
          <div className="w-full max-w-md">
            <div className="rounded-3xl bg-[#080c1a]/78 backdrop-blur-xl border border-[#00f0ff]/25 shadow-[0_12px_48px_rgba(0,0,0,0.65),0_0_35px_rgba(0,240,255,0.08)] p-6 sm:p-8 relative overflow-hidden">
              {/* Top glowing accent line */}
              <div
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00f0ff]/70 to-[#8b5cf6]/70"
                aria-hidden="true"
              />

              {/* Branding Header */}
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#00f0ff]/10 border border-[#00f0ff]/30 mb-3 shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                  <Atom className="w-6 h-6 text-[#00f0ff]" />
                </div>
                <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Quantum Circuit Simulator
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {mode === 'forgot'
                    ? 'Reset your quantum lab credentials'
                    : 'Sign in to save circuits and run simulations'}
                </p>
              </div>

              {/* Animated Tab Switcher (Sign In / Create Account) */}
              {mode !== 'forgot' && (
                <div
                  role="tablist"
                  aria-label="Authentication mode"
                  className="grid grid-cols-2 p-1 rounded-xl bg-[#05070f]/80 border border-white/10 mb-6"
                >
                  {(
                    [
                      { id: 'login', label: 'Sign In' },
                      { id: 'signup', label: 'Create Account' },
                    ] as const
                  ).map((tab) => {
                    const active = mode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => switchMode(tab.id)}
                        className={`relative py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors ${
                          active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="auth-tab-pill"
                            transition={
                              reducedMotion
                                ? { duration: 0.08 }
                                : { type: 'spring', stiffness: 400, damping: 32 }
                            }
                            className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#00f0ff]/20 to-[#8b5cf6]/25 border border-[#00f0ff]/35"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {serverError && (
                <div
                  role="alert"
                  className="mb-4 flex items-center gap-2 rounded-xl bg-rose-500/10 border border-rose-400/30 px-3.5 py-2.5 text-xs text-rose-300"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{serverError}</span>
                </div>
              )}

              <AnimatePresence mode="wait">
                {mode === 'forgot' ? (
                  <motion.form
                    key="forgot-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: reducedMotion ? 0.05 : 0.2 }}
                    className="space-y-4"
                    noValidate
                  >
                    {resetSent ? (
                      <div className="rounded-2xl bg-emerald-500/10 border border-emerald-400/30 p-4 text-center space-y-2">
                        <CheckCircle2 className="w-7 h-7 text-emerald-400 mx-auto" />
                        <p className="text-sm font-medium text-white">Reset link sent</p>
                        <p className="text-xs text-slate-300">
                          If an account exists for <span className="text-[#00f0ff]">{email}</span>,
                          check your inbox for recovery instructions.
                        </p>
                      </div>
                    ) : (
                      <div>
                        <label
                          htmlFor="reset-email"
                          className="block text-xs font-medium text-slate-300 mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="reset-email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                          aria-invalid={Boolean(touched.email && errors.email)}
                          placeholder="you@quantumlab.dev"
                          className="w-full rounded-xl bg-[#05070f]/80 border border-white/15 focus:border-[#00f0ff]/60 focus:outline-none focus:ring-1 focus:ring-[#00f0ff]/40 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors"
                        />
                        {touched.email && errors.email && (
                          <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                        )}
                      </div>
                    )}

                    {!resetSent && (
                      <button
                        type="submit"
                        disabled={submitting !== null}
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#00f0ff] to-[#8b5cf6] text-[#05070f] hover:opacity-95 disabled:opacity-60 transition-opacity shadow-[0_0_24px_rgba(0,240,255,0.28)]"
                      >
                        {submitting === 'email' && <Loader2 className="w-4 h-4 animate-spin" />}
                        Send Reset Link
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => switchMode('login')}
                      className="w-full inline-flex items-center justify-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors pt-1"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Back to Sign In
                    </button>
                  </motion.form>
                ) : (
                  <motion.form
                    key={mode}
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: reducedMotion ? 0.05 : 0.2 }}
                    className="space-y-4"
                    noValidate
                  >
                    {/* Full Name (Sign Up only) */}
                    {mode === 'signup' && (
                      <div>
                        <label
                          htmlFor="auth-name"
                          className="block text-xs font-medium text-slate-300 mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="auth-name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                          aria-invalid={Boolean(touched.name && errors.name)}
                          placeholder="Anurudh J"
                          className="w-full rounded-xl bg-[#05070f]/80 border border-white/15 focus:border-[#00f0ff]/60 focus:outline-none focus:ring-1 focus:ring-[#00f0ff]/40 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors"
                        />
                        {touched.name && errors.name && (
                          <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                        )}
                      </div>
                    )}

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="auth-email"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="auth-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (!touched.email) setTouched((t) => ({ ...t, email: true }));
                        }}
                        aria-invalid={Boolean(touched.email && errors.email)}
                        placeholder="you@quantumlab.dev"
                        className="w-full rounded-xl bg-[#05070f]/80 border border-white/15 focus:border-[#00f0ff]/60 focus:outline-none focus:ring-1 focus:ring-[#00f0ff]/40 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors"
                      />
                      {touched.email && errors.email && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                      )}
                    </div>

                    {/* Password */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="auth-password"
                          className="block text-xs font-medium text-slate-300"
                        >
                          Password
                        </label>
                        {mode === 'login' && (
                          <button
                            type="button"
                            onClick={() => switchMode('forgot')}
                            className="text-xs text-[#00f0ff] hover:text-cyan-300 transition-colors"
                          >
                            Forgot password?
                          </button>
                        )}
                      </div>

                      <div className="relative">
                        <input
                          id="auth-password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                          aria-invalid={Boolean(touched.password && errors.password)}
                          placeholder="••••••••"
                          className="w-full rounded-xl bg-[#05070f]/80 border border-white/15 focus:border-[#00f0ff]/60 focus:outline-none focus:ring-1 focus:ring-[#00f0ff]/40 pl-3.5 pr-10 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((s) => !s)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white transition-colors"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      {touched.password && errors.password && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.password}</p>
                      )}

                      {/* Strength Meter (Sign Up only) */}
                      {mode === 'signup' && password.length > 0 && (
                        <div className="mt-2">
                          <div className="grid grid-cols-4 gap-1.5 mb-1">
                            {[1, 2, 3, 4].map((step) => (
                              <div
                                key={step}
                                className={`h-1 rounded-full transition-colors ${
                                  strength.score >= step ? strength.color : 'bg-white/10'
                                }`}
                              />
                            ))}
                          </div>
                          <div className="flex justify-between text-[11px] text-slate-400">
                            <span>Password strength</span>
                            <span className="font-mono text-slate-200">{strength.label}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Confirm Password (Sign Up only) */}
                    {mode === 'signup' && (
                      <div>
                        <label
                          htmlFor="auth-confirm"
                          className="block text-xs font-medium text-slate-300 mb-1.5"
                        >
                          Confirm Password
                        </label>
                        <input
                          id="auth-confirm"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="new-password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          onBlur={() => setTouched((t) => ({ ...t, confirm: true }))}
                          aria-invalid={Boolean(touched.confirm && errors.confirm)}
                          placeholder="••••••••"
                          className="w-full rounded-xl bg-[#05070f]/80 border border-white/15 focus:border-[#00f0ff]/60 focus:outline-none focus:ring-1 focus:ring-[#00f0ff]/40 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors"
                        />
                        {touched.confirm && errors.confirm && (
                          <p className="mt-1.5 text-xs text-rose-400">{errors.confirm}</p>
                        )}
                      </div>
                    )}

                    {/* Remember me */}
                    <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-3.5 h-3.5 rounded border-white/20 bg-[#05070f] text-[#00f0ff] focus:ring-[#00f0ff]/40"
                      />
                      <span>Remember me on this device</span>
                    </label>

                    {/* Primary CTA */}
                    <button
                      type="submit"
                      disabled={submitting !== null}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#00f0ff] to-[#8b5cf6] text-[#05070f] hover:opacity-95 disabled:opacity-60 transition-opacity shadow-[0_0_24px_rgba(0,240,255,0.28)]"
                    >
                      {submitting === 'email' && <Loader2 className="w-4 h-4 animate-spin" />}
                      {mode === 'login' ? 'Sign In' : 'Create Account'}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* OAuth Divider & Buttons */}
              {mode !== 'forgot' && (
                <>
                  <div className="relative my-5">
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                      <div className="w-full border-t border-white/10" />
                    </div>
                    <div className="relative flex justify-center text-[11px] uppercase tracking-wider">
                      <span className="bg-[#080c1a] px-2.5 text-slate-400">
                        or continue with email
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      disabled={submitting !== null}
                      onClick={() => handleOAuth('github')}
                      className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-medium text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/25 transition-all disabled:opacity-60"
                    >
                      {submitting === 'github' ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Github className="w-4 h-4" />
                      )}
                      Continue with GitHub
                    </button>

                    <button
                      type="button"
                      disabled={submitting !== null}
                      onClick={() => handleOAuth('google')}
                      className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-medium text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/25 transition-all disabled:opacity-60"
                    >
                      {submitting === 'google' ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                          <path
                            fill="#EA4335"
                            d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.9 3.5 14.7 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z"
                          />
                        </svg>
                      )}
                      Continue with Google
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Guest Access Link */}
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={handleGuest}
                className="text-xs sm:text-sm text-slate-400 hover:text-[#00f0ff] transition-colors underline underline-offset-4 decoration-white/20 hover:decoration-[#00f0ff]/60"
              >
                Continue as Guest →
              </button>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
