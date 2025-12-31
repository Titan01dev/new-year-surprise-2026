// components/DateLock.jsx
export default function DateLock({ children }) {
    const unlockDate = new Date("Jan 9, 2026");
    const now = new Date();
  
    if (now < unlockDate) {
      return (
        <div className="text-white text-center">
          <h2>Complete your exam to reveal the next secret 💌</h2>
          <p>{Math.ceil((unlockDate - now) / 86400000)} days left</p>
        </div>
      );
    }
  
    return children;
  }
  