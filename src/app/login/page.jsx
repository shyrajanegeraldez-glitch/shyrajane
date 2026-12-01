"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
    const router = useRouter();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const validUsername = "geraldez";
    const validPassword = "121706";

    function handleLogin() {
        if (username === "" && password === "") {
            setError("Please enter your username and password.");
        }
        else if (username === "") {
            setError("Please enter your username.");
        }
        else if (password === "") {
            setError("Please enter your password.");
        }
        else if (username !== validUsername) {
            setError("Incorrect username.");
        }
        else if (password !== validPassword) {
            setError("Incorrect password.");
        }
        else {
            setError("");
            router.push("/profile");
        }
    }

    return (
        <div className="container">
            <div className="login-box">
                <h1>Login Form</h1>

                <input
                    type="text"
                    placeholder="Enter Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <label>
                    <input
                        type="checkbox"
                        checked={showPassword}
                        onChange={(e) => setShowPassword(e.target.checked)}
                    />
                    Show Password
                </label>

                {error && <p className="error">{error}</p>}

                <button onClick={handleLogin}>
                    Login
                </button>
            </div>
        </div>
    );
}
