export default function ScrollPage({ children, stage }) {
    return (
      <div
        key={stage}
        className="min-h-screen overflow-y-auto overscroll-contain"
      >
        {children}
      </div>
    );
  }
  