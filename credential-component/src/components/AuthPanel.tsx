import "../styles/auth.css";

interface Props {
  isRight: boolean;
  setIsRight: (val: boolean) => void;
}

const AuthPanel: React.FC<Props> = ({ isRight, setIsRight }) => {
  const toggleSide = () => {
    setIsRight(!isRight);
  };

  return (
    <div className={`overlay-panel ${isRight ? "right active" : "left active"}`}>
      <div className="d-flex flex-column h-100 justify-content-center align-items-center text-white p-4">
        {isRight ? (
          <>
            <h2>Welcome Back!</h2>
            <p>To keep connected with us please login with your personal info</p>
            <button
              className="btn border border-white border-2 fw-bold mt-3 text-white"
              onClick={toggleSide}
            >
              Login
            </button>
          </>
        ) : (
          <>
            <h2>Hello, Friend!</h2>
            <p>Enter your personal details and start your journey with us</p>
            <button
              className="btn border border-white border-2 fw-bold mt-3 text-white"
              onClick={toggleSide}
            >
              Register
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthPanel;
