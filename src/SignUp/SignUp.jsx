import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

const Signup = () => {
    const [formData, setFormData] = useState({ name: "", email: "", password: "" });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post("http://localhost:8080/users", formData)
            .then(() => {
                toast.success("Sign Up Successful")
                setTimeout(() => {
                    navigate("/login")
                }, 3000)

            })
    };

    return (

        <div className="signup-page">
            <form className="signup-form" onSubmit={handleSubmit}>
                <ToastContainer />
                <h2 className="form-title">Sign Up</h2>
                <input
                    className="form-input"
                    type="text"
                    name="name"
                    placeholder="Name"
                    onChange={handleChange}
                    required
                />
                <input
                    className="form-input"
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                    required
                />
                <input
                    className="form-input"
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    required
                />
                <button className="submit-button" type="submit">Register</button>
                <p className="form-footer">
                    Already have an account? <a href="/login">Login</a>
                </p>
            </form>
        </div>

    );
};

export default Signup;
