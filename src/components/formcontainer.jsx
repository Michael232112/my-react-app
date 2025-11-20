function FormContainer() {
    return (
        <> {/* Use a React Fragment to return multiple elements */}
            <form>
                <h2>Login</h2>
                <label>Username</label>
                <input type="text" placeholder="Username" />
                <label>Password</label>
                <input type="password" placeholder="Password" />
                <button type="submit">Login</button>
            </form>

            <form>
                <h2>Sign Up</h2>
                <label>Email</label>
                <input type="email" placeholder="Email" />
                <label>Username</label>
                <input type="text" placeholder="Username" />
                <label>Password</label>
                <input type="password" placeholder="Password" />
                <label>Confirm Password</label>
                <input type="password" placeholder="Confirm Password" />
                <button type="submit">Sign Up</button>
            </form>
        </>
    );
}
export default FormContainer;