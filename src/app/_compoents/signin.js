const Signin = () => {
    return (
        <div className="form-layer">
            <h2 className="form-title">WellCome !</h2>
            <form>
                <div className="mb-3">
                    <label htmlFor="signInName" className="form-label">Name:</label>
                    <input type="text" className="form-control" id="signInName" aria-describedby="emailHelp" />
                </div>
                <div className="mb-3">
                    <label htmlFor="signInEmail" className="form-label">Email address</label>
                    <input type="email" className="form-control" id="signInEmail" aria-describedby="emailHelp" />
                </div>
                <div className="mb-3">
                    <label htmlFor="signInPassword" className="form-label">Password</label>
                    <input type="password" className="form-control" id="signInPassword" />
                </div>
                <button type="submit" className="signup-btn">
                    <span>Ready To Chat !</span>
                </button>
            </form>
        </div>
    );
};

export default Signin;