import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import videoReducer from "./slices/videoSlice";
import clipReducer from "./slices/clipSlice";
import editorReducer from "./slices/editorSlice";
import projectReducer from "./slices/projectSlice";
import uiReducer from "./slices/uiSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    video: videoReducer,
    clip: clipReducer,
    editor: editorReducer,
    project: projectReducer,
    ui: uiReducer,
  },
  devTools: process.env.NODE_ENV !== "production",
});

export default store;
