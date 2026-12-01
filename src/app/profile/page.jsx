"use client";

import { useRouter } from "next/navigation";

export default function Profile() {
    const router = useRouter();

    return (
        <div className="container">
            <div className="profile-box">

                <h1>My Profile</h1>

                <img
                    src="/cutie.jpg"
                    alt="My Profile Picture"
                    width="150"
                    height="150"
                    style={{
                        borderRadius: "50%",
                        objectFit: "cover"
                    }}
                />

                <h2>Shyra Geraldez</h2>
                <p>2nd Year, BSIT</p>

                <button onClick={() => router.back()}>
                    Back to Login
                </button>

            </div>
        </div>
    );
}
