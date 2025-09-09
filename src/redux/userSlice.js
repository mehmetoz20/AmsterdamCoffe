import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";

// 🔑 Register (Auth + Firestore)
export const register = createAsyncThunk(
  "user/register",
  async (
    { email, password, firstName, lastName, phone, dob, gender },
    { rejectWithValue }
  ) => {
    try {
      const auth = getAuth();
      const db = getFirestore();

      // Auth kaydı
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      // Firestore’a ek bilgi kaydı
      await setDoc(doc(db, "users", user.uid), {
        firstName,
        lastName,
        phone,
        dob,
        gender,
        email: user.email,
        createdAt: new Date().toISOString(),
      });

      console.log("REGISTER SUCCESS user:", user.email, user.uid);
      return { email: user.email, uid: user.uid };
    } catch (error) {
      console.log("REGISTER ERROR:", error.message);
      return rejectWithValue(error.message);
    }
  }
);

// 🔑 Login
export const login = createAsyncThunk(
  "user/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const auth = getAuth();
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      console.log("LOGIN SUCCESS user:", user.email, user.uid);
      return { email: user.email, uid: user.uid };
    } catch (error) {
      console.log("LOGIN ERROR:", error.message);
      return rejectWithValue(error.message);
    }
  }
);

// 🔑 Logout
export const logout = createAsyncThunk("user/logout", async () => {
  const auth = getAuth();
  await signOut(auth);
  console.log("LOGOUT SUCCESS");
});

// 📌 Initial State
const initialState = {
  email: "",
  password: "",
  uid: null,
  firstName: "",
  lastName: "",
  phone: "",
  dob: "",
  gender: "",
  isAuth: false,
  error: null,
};

// 📌 Slice
const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setEmail: (state, action) => {
      state.email = action.payload;
    },
    setPassword: (state, action) => {
      state.password = action.payload;
    },
    setIsAuth: (state, action) => {
      state.isAuth = action.payload; // 🔑 eksik olan reducer eklendi
    },
    // 🔑 Firestore güncelleme → Redux update
    updateUser: (state, action) => {
      const { firstName, lastName, phone, dob, gender } = action.payload;
      if (firstName !== undefined) state.firstName = firstName;
      if (lastName !== undefined) state.lastName = lastName;
      if (phone !== undefined) state.phone = phone;
      if (dob !== undefined) state.dob = dob;
      if (gender !== undefined) state.gender = gender;
    },
  },
  extraReducers: (builder) => {
    // register
    builder.addCase(register.fulfilled, (state, action) => {
      console.log("REDUX → register.fulfilled payload:", action.payload);
      state.isAuth = true;
      state.email = action.payload.email;
      state.uid = action.payload.uid;
    });
    builder.addCase(register.rejected, (state, action) => {
      console.log("REDUX → register.rejected error:", action.payload);
      state.error = action.payload;
      state.isAuth = false;
    });

    // login
    builder.addCase(login.fulfilled, (state, action) => {
      console.log("REDUX → login.fulfilled payload:", action.payload);
      state.isAuth = true;
      state.email = action.payload.email;
      state.uid = action.payload.uid;
    });
    builder.addCase(login.rejected, (state, action) => {
      console.log("REDUX → login.rejected error:", action.payload);
      state.error = action.payload;
      state.isAuth = false;
    });

    // logout
    builder.addCase(logout.fulfilled, (state) => {
      console.log("REDUX → logout.fulfilled");
      state.isAuth = false;
      state.email = "";
      state.password = "";
      state.uid = null;
      state.firstName = "";
      state.lastName = "";
      state.phone = "";
      state.dob = "";
      state.gender = "";
    });
  },
});

export const { setEmail, setPassword, updateUser, setIsAuth } = userSlice.actions;
export default userSlice.reducer;
