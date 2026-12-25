import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Unexpected display error'
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('PHYSITRY render error:', error, info.componentStack);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetAndReload = () => {
    try {
      window.localStorage.removeItem('physitry_neet_progress_v1');
      if ('caches' in window) {
        caches.keys().then((keys) => keys.forEach((k) => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker
          .getRegistrations()
          .then((regs) => regs.forEach((r) => r.unregister()));
      }
    } catch {
      // Ignore cleanup errors
    }
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-dvh w-full flex items-center justify-center bg-[#030714] px-5 text-[#F5F7FF]">
        <div className="w-full max-w-[380px] rounded-2xl border border-[#F5C542]/40 bg-[#08122E] p-6 text-center space-y-4">
          <p className="text-[11px] font-bold tracking-[0.12em] text-[#F5C542]">
            PHYSITRY - NEET PHYSICS
          </p>
          <h1 className="text-lg font-extrabold text-white">Something went wrong</h1>
          <p className="text-xs leading-relaxed text-[#A8B8E0]">
            The app hit a temporary display error ({this.state.message}). Tap below to recover.
          </p>
          <div className="space-y-2 pt-1">
            <button
              type="button"
              onClick={this.handleReload}
              className="h-11 w-full rounded-xl bg-[#F5C542] text-xs font-bold text-[#050B1F]"
            >
              Reload App
            </button>
            <button
              type="button"
              onClick={this.handleResetAndReload}
              className="h-10 w-full rounded-xl border border-[#F5C542]/35 text-xs font-semibold text-[#FFE184]"
            >
              Clear Cache &amp; Reset Saved Progress
            </button>
          </div>
        </div>
      </div>
    );
  }
}
