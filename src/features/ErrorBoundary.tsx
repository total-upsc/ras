import { Component, type ReactNode } from "react";

/** Shows a way out instead of a blank page if a screen crashes. Saved data is untouched. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="card stack">
        <h2>Something broke on this screen</h2>
        <p className="muted">Your results and progress are safe. Go back and try again.</p>
        <code className="faint">{this.state.error.message}</code>
        <div>
          <button
            type="button"
            className="btn primary"
            onClick={() => {
              this.setState({ error: null });
              location.hash = "#/learn";
            }}
          >
            Back to Learn
          </button>
        </div>
      </div>
    );
  }
}
