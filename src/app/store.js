import {configureStore} from "@reduxjs/toolkit";
import userReducer from "../slices/userSlice";
import fruitsReducer from "../slices/fruitsSlice";

const store = configureStore ({
    reducer: {
        //store every slices
        usersInfo: userReducer,
        fruitsInfo: fruitsReducer,
    },
});
export default store;