// import { Link } from "react-router-dom";
// import "../css/forgetpaaword.css";
// import { useState } from "react";

// function ForgotPassword() {
//   const [email, setEmail] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Backend API yahan call hogi
//     console.log("Email:", email);

//     alert("Password reset link sent to your email.");
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
//       <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
//         <h2 className="text-3xl font-bold text-center text-blue-600 mb-2">
//           Forgot Password
//         </h2>

//         <p className="text-center text-gray-500 mb-6">
//           Enter your registered email address to receive a password reset link.
//         </p>

//         <form onSubmit={handleSubmit}>
//           <div className="mb-5">
//             <label className="block mb-2 font-medium">
//               Email Address
//             </label>

//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
//           >
//             Send Reset Link
//           </button>
//         </form>

//         <div className="text-center mt-6">
//           <Link
//             to="/"
//             className="text-blue-600 hover:underline"
//           >
//             Back to Login
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ForgotPassword;

import { Link } from "react-router-dom";
import "../css/forgetpaaword.css";
import { useState } from "react";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email:", email);
    alert("Password reset link sent to your email.");
  };

  return (
    <div className="forgot-container">
      <div className="forgot-card">
        <h2>Forgot Password</h2>

        <p>
          Enter your registered email address to receive a password reset link.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button className="reset-btn" type="submit">
            Send Reset Link
          </button>
        </form>

        <div className="back-login">
          <Link to="/login">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;