import React from "react";

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error:", error, errorInfo);
        this.setState({ errorInfo });
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{
                    minHeight: "100vh",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#f0f7fe",
                    padding: "24px",
                    fontFamily: "system-ui, sans-serif",
                    color: "#0f172a",
                    textAlign: "center"
                }}>
                    <div style={{
                        maxWidth: "600px",
                        backgroundColor: "#ffffff",
                        padding: "32px",
                        borderRadius: "20px",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                        border: "1px solid #e2e8f0"
                    }}>
                        <div style={{
                            width: "48px",
                            height: "48px",
                            borderRadius: "50%",
                            backgroundColor: "#fee2e2",
                            color: "#ef4444",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "24px",
                            margin: "0 auto 16px"
                        }}>
                            ⚠️
                        </div>
                        <h2 style={{ fontSize: "20px", fontWeight: "bold", margin: "0 0 8px" }}>
                            Something interrupted rendering
                        </h2>
                        <p style={{ fontSize: "14px", color: "#64748b", margin: "0 0 16px" }}>
                            {this.state.error?.message || "An unexpected error occurred in this view."}
                        </p>
                        <button
                            onClick={() => window.location.reload()}
                            style={{
                                padding: "10px 20px",
                                backgroundColor: "#0284c7",
                                color: "#ffffff",
                                border: "none",
                                borderRadius: "9999px",
                                fontWeight: "600",
                                fontSize: "13px",
                                cursor: "pointer"
                            }}
                        >
                            Reload FlowGrid
                        </button>
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;
