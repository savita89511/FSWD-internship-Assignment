import { useState } from "react";

function SignupForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const validate = () => {
    if (!email.includes("@")) {
      setMessage("Invalid Email");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be 6+ characters");
      return;
    }

    setMessage("Signup Successful");
  };

  return (
    <div>
      <h1>Signup</h1>

      <input
        type="text"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={validate}>Submit</button>

      <p>{message}</p>
    </div>
  );
}

export default SignupForm;