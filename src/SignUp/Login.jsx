import axios from "axios";
import { use, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

const Login = () => {
    const [users, setUser] = useState();
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const navigate = useNavigate();

    const { email, password } = formData;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email === "" || password === "") {
            toast.error("Please fill all fields");
            return;
        }
        axios.get("http://localhost:8080/users")
            .then((res) => {
                console.log(res.data);
                const validation = res.data.find((user) =>
                    user.email === email && user.password === password
                );
                console.log(validation);


                if (validation) {
                    toast.success("Logged in successfully!");
                    setTimeout(() => {
                        navigate("/")
                    }, 3000)
                }
                else {
                    toast.error("Invalid Credentials")
                }
            })

    };

    return (
        <div className="login-page">
            <form className="login-form" onSubmit={handleSubmit}>
                <ToastContainer />
                <h2 className="form-title">Login</h2>
                <input
                    className="form-input"
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={email}
                    onChange={handleChange}
                    required
                />
                <input
                    className="form-input"
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={password}
                    onChange={handleChange}
                    required
                />
                <button className="submit-button" type="submit">Login</button>
                <p className="form-footer">
                    Don't have an account? <a href="/signup">Register</a>
                </p>
            </form>
        </div>
    );
};

export default Login;
