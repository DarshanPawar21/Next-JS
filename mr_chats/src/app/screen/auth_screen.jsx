"use client"
import "../_compoents/signup.css";
import Image from "next/image";
import png from "../_accest/gradient.png";
import Spline from '@splinetool/react-spline/next';
import Signup from "../_compoents/signup";
import { useState } from "react";
import Signin from "../_compoents/signin";
const Auth_screen = () => {
    const [isSignup, setIsSignup] = useState(false);
    return (
        <section className="bg">
            <Image
                alt=""
                className="image-grediat"
                fill
                priority
                sizes="100vw"
                src={png}
            />

            <div className="main">
                <div className="left-side">
                    <div className="name-1 d-flex flex-column justify-content-center align-items-center">
                        <span className="n1 ">
                            Mr <span>Chats</span>
                        </span>
                        <p className="brand-description">
                            Good conversations start with a simple hello.
                        </p>
                    </div>
                </div>

                {isSignup ? <Signup /> : <Signin />}

                <div className="right-side">
                    <div className="button">
                        <div>
                            <button
                                type="button"
                                className="btn signup"
                                onClick={() => setIsSignup(true)}
                            >
                                <span>Sign Up</span>
                            </button>
                        </div>
                        <div>
                            <button
                                type="button"
                                className="btn signup"
                                onClick={() => setIsSignup(false)}
                            >
                                <span>Sign In</span>
                            </button>
                        </div>
                    </div>
                    <div className="spline-scene">
                        <Spline
                            scene="https://prod.spline.design/8RSMza-GlI9I0TtU/scene.splinecode"
                            style={{ width: "100%", height: "100%" }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};
export default Auth_screen;