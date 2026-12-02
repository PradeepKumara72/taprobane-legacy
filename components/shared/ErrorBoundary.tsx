'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('WebGL / 3D Canvas Error Boundary caught an error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="fixed inset-0 flex items-center justify-center bg-[#07090E] p-6 z-50 text-white font-mono">
          <div className="max-w-md p-6 rounded-2xl border border-red-500/30 bg-red-950/20 backdrop-blur-xl">
            <h2 className="text-lg font-bold text-red-400 mb-2">Graphics Engine Error</h2>
            <p className="text-xs text-slate-300 mb-4">
              WebGL context was interrupted or encountered an unexpected hardware error.
            </p>
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="px-4 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-xs text-red-300 font-semibold"
            >
              Attempt Engine Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
