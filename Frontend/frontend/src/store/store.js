import { combineReducers, configureStore } from "@reduxjs/toolkit";
import loginReducer from "../slice/loginSlice";
import { version } from "react";
import storage from "redux-persist/lib/storage";
import persistStore from "redux-persist/es/persistStore";
import persistReducer from "redux-persist/es/persistReducer";

const persistConfig = {
  key: "root",
  version: 1,
  storage,
  whitelist: ["login"], //only these slices will be persisted
};

const rootReducer = combineReducers({
  //combine reducers
  login: loginReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer); //persist reducer

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

const persistor = persistStore(store);

export { store, persistor };
