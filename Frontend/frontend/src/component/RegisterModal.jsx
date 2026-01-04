// import React, { useState } from "react";
// import Modal from "react-modal";
// import "../css/LoginModal.css"; // Import the CSS for RegisterModal
// import axios from "axios";
// import toast from "react-hot-toast";

// const RegisterModal = ({ isOpen, onRequestClose }) => {
//   const [form, setForm] = useState({
//     role: "",
//     name: "",
//     email: "",
//     password: "",
//   });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const response = await axios.post(
//         "http://localhost:8091/api/user/register",
//         form
//       );
//       console.log("User  registered successfully:", response.data);
//       toast.success(`${form.role} registered successfully`);
//       setForm({ role: "", name: "", email: "", password: "" });
//       onRequestClose();
//     } catch (error) {
//       console.log(error);
//       if (error.response.data.message == undefined) {
//         toast.error(error.response.data.password);
//         console.log(error.response.data.password);
//       } else toast.error(error.response.data.message);
//     }
//   };

//   return (
//     <Modal
//       isOpen={isOpen}
//       onRequestClose={onRequestClose}
//       contentLabel="Register Modal"
//       className="modal"
//       overlayClassName="modal-overlay"
//     >
//       <button className="close-button" onClick={onRequestClose}>
//         X
//       </button>
//       <h2>Register</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="Username *"
//           value={form.name}
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//           required
//         />
//         <input
//           type="email"
//           placeholder="Email *"
//           value={form.email}
//           onChange={(e) => setForm({ ...form, email: e.target.value })}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Password *"
//           value={form.password}
//           onChange={(e) => setForm({ ...form, password: e.target.value })}
//           required
//         />

//         <select
//           id="role"
//           value={form.role}
//           onChange={(e) => setForm({ ...form, role: e.target.value })}
//           required
//         >
//           <option value="" disabled>
//             Select User Type *
//           </option>
//           <option value="farmer">Farmer</option>
//           <option value="dealer">Dealer</option>
//         </select>
//         <button type="submit">Register</button>
//       </form>
//     </Modal>
//   );
// };

// export default RegisterModal;
