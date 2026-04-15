import API from "../api/axios";

function Login() {
  const handleLogin = async () => {
    try {
      // simulate OAuth email
      const email = "user@gmail.com";

      const res = await API.post("auth/oauth/", { email });

      localStorage.setItem("token", res.data.access);
      localStorage.setItem("email", email);

      if (email.includes("creator")) {
        localStorage.setItem("role", "creator");
      } else {
        localStorage.setItem("role", "user");
      }

      window.location.href = "/sessions";
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow w-96 text-center">
        <h2 className="text-2xl font-bold mb-6">
          Sign in
        </h2>

        <button
          onClick={handleLogin}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg mb-3"
        >
          Continue with Google
        </button>

        <button
          onClick={() => {
            const email = "creator@gmail.com";
            localStorage.setItem("role", "creator");
            localStorage.setItem("email", email);
            handleLogin();
          }}
          className="w-full bg-gray-800 hover:bg-gray-900 text-white py-2 rounded-lg"
        >
          Continue as Creator
        </button>

        <p className="text-xs text-gray-500 mt-4">
          *OAuth is simulated for this project
        </p>
      </div>
    </div>
  );
}

export default Login;