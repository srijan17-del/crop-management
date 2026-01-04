// import React, { useEffect, useState } from "react";
// import Modal from "react-modal";
// import "../css/LoginModal.css"; // Create a CSS file for modal styles if needed
// import axios from "axios";
// import { useDispatch } from "react-redux";
// import { loginSuccess } from "../slice/loginSlice";
// import { useNavigate } from "react-router-dom";
// import toast, { Toaster } from "react-hot-toast";

// const LoginModal = ({ isOpen, onRequestClose, onSwitchToRegister }) => {
//   const [form, setForm] = useState({
//     role: "",
//     name: "",
//     email: "",
//     password: "",
//   });
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axios.post(
//         "http://localhost:8091/api/user/login",
//         form
//       );
//       console.log(response.data);
//       toast.success("Login successful");
//       const userDetailsResponse = await axios.get(
//         `http://localhost:8091/api/user/getUser/${form.email}`
//       );
//       onRequestClose();
//       const { Data, Token } = response.data;

//       console.log(userDetailsResponse.data);
//       dispatch(
//         loginSuccess({ Data, Token, userDetails: userDetailsResponse.data })
//       );

//       if (form.role === "farmer") {
//         navigate("/farmer"); // Redirect to farmer page
//       } else if (form.role === "dealer") {
//         navigate("/dealer"); // Redirect to dealer page
//       }
//       setForm({ role: "", name: "", email: "", password: "" });
//     } catch (error) {
//       console.log(error);
//       if (error.response.data.message == undefined) {
//         toast.error(error.response.data.password);
//         console.log(error.response.data.password);
//       } else toast.error(error.response.data.message);
//     }
//   };
//   // useEffect(() => {}, []);

//   return (
//     <div>
//       <Toaster />
//       <Modal
//         isOpen={isOpen}
//         onRequestClose={onRequestClose}
//         contentLabel="Login Modal"
//         className="modal"
//         overlayClassName="modal-overlay"
//       >
//         <button className="close-button" onClick={onRequestClose}>
//           X
//         </button>
//         <h2>Login</h2>
//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             placeholder="Username *"
//             value={form.name}
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//             required
//           />
//           <input
//             type="email"
//             placeholder="Email *"
//             value={form.email}
//             onChange={(e) => setForm({ ...form, email: e.target.value })}
//             required
//           />
//           <input
//             type="password"
//             placeholder="Password *"
//             value={form.password}
//             onChange={(e) => setForm({ ...form, password: e.target.value })}
//             required
//           />

//           <select
//             id="role"
//             value={form.role}
//             onChange={(e) => setForm({ ...form, role: e.target.value })}
//             required
//           >
//             <option value="" disabled>
//               Select User Type *
//             </option>
//             <option value="farmer">Farmer</option>
//             <option value="dealer">Dealer</option>
//           </select>
//           <button type="submit">Login</button>
//         </form>
//         <p className="register-prompt">
//           New user?{" "}
//           <button onClick={onSwitchToRegister} className="register-button">
//             {" "}
//             Register
//           </button>
//         </p>
//       </Modal>
//     </div>
//   );
// };

// export default LoginModal;
