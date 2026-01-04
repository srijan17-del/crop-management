import { createSlice } from "@reduxjs/toolkit";

const loginSlice = createSlice({
  name: "login",
  initialState: {
    Data: null,
    Token: null,
    userDetails: null,
    purchaseStatus: false,
  },
  reducers: {
    loginSuccess: (state, action) => {
      state.Data = action.payload.Data;
      state.Token = action.payload.Token;
      state.userDetails = action.payload.userDetails;
    },
    logout: (state) => {
      state.Data = null;
      state.Token = null;
      state.userDetails = null;
      state.purchaseStatus = false;
    },
    updateUser: (state, action) => {
      state.userDetails = action.payload.userDetails;
      state.Data.name = action.payload.name;
      state.Data.email = action.payload.email; // Update userDetails with the new data
    },
    setPurchaseStatus: (state, action) => {
      state.purchaseStatus = action.payload; // Set purchaseStatus based on action payload
    },
  },
});

export const { loginSuccess, logout, updateUser, setPurchaseStatus } =
  loginSlice.actions;
export default loginSlice.reducer;
