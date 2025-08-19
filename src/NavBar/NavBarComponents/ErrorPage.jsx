import { useNavigate } from "react-router-dom";

const ErrorPage = () => {
    const navigate = useNavigate();

    return (
        <div className="error-container">
            <img
                src="https://icon2.cleanpng.com/20190705/ljv/kisspng-cat-dog-vector-graphics-cartoon-puppy-5d1eebd478d9d8.289365791562307540495.jpg"
                alt="404 Not Found"
                className="error-image"
            />
            <h1 className="error-title">404 - Page Not Found</h1>
            <p className="error-text">
                Oops! The page you're looking for doesn't exist or has been moved.
            </p>
            <button className="error-button" onClick={() => navigate("/")}>
                Go Back Home
            </button>
        </div>
    );
};

export default ErrorPage;
