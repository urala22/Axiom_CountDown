import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black text-green-400 flex items-center justify-center p-4">
          <div className="text-center max-w-2xl">
            <h1 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              ⚠️ Error
            </h1>
            <p className="text-xl mb-4" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
              Something went wrong. Please check the browser console for details.
            </p>
            <pre className="bg-gray-900 p-4 rounded text-left text-sm overflow-auto mb-4">
              {this.state.error?.toString()}
            </pre>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-green-600 hover:bg-green-700 text-black font-bold rounded-md"
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

