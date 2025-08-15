import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-hot-toast";
import {
  loginUser,
  logoutUser,
  getUserById,
  updateUser,
  getAllOrderUsers,
  gettingSession,
  getAllStores,
} from "@/actions/user";
import { getSession } from "@/actions/session";

const initialState = {
  user: {},
  users: [],
  isLoggedIn: false,
  stores: [],
};

if (typeof window !== 'undefined') {
  const isAuthenticated = localStorage?.getItem('isLoggedIn')

  if (isAuthenticated) {
    initialState.isLoggedIn = true
  }
}

// export const doLogin = createAsyncThunk(
//     "userSlice/doLogin",
//     async ({ setLoading, formData, router }) => {
//         try {
//             setLoading(true)
//             console.log("Login user:", formData);
//             const data = await loginUser({ formData });
//             console.log("LoggedIn user", data);
//             if (data?.incompleteVerification) {
//                 router.push(`/auth/verify-otp?id=${data.id}`);
//             }
//             if (data?.success) {
//                 router.push("/");
//             }
//             if (data.error) {
//                 return toast.error(data.error);
//             } else {
//                 toast.success('Login Succesfully!');
//             }
//             return data;
//         } catch (error) {
//             console.error(error);
//         } finally {
//             setLoading(false)
//         }
//     }
// );

export const doLogin = createAsyncThunk(
  "userSlice/doLogin",
  async ({ setLoading, formData }, thunkAPI) => {
    try {
      setLoading(true);
      const data = await loginUser({ formData });
      console.log("LoggedIn user", data);

      if (data.error) {
        toast.error(data.error, { duration: 2000 });
        return thunkAPI.rejectWithValue(data.error);
      }

      if (data.incompleteVerification) {
        toast.info("Verification required", { duration: 2000 });
      } else {
        localStorage?.setItem('isLoggedIn', JSON.stringify(true))
        toast.success("Login Successfully!", { duration: 2000 });
      }

      return data;
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong", { duration: 2000 });
      return thunkAPI.rejectWithValue(error.message);
    } finally {
      setLoading(false);
    }
  }
);

export const getSessionState = createAsyncThunk(
  "userSlice/getSessionState",
  async ({ setLoading }) => {
    try {
      setLoading(true);
      const data = await gettingSession();
      console.log("Session data:", data);
      if (data.error) {
        localStorage.removeItem('isLoggedIn')
      } else {
        localStorage.setItem('isLoggedIn', JSON.stringify(true));
      }
      return data.session;
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong", { duration: 2000 });
    } finally {
      setLoading(false);
    }
  }
);

export const gettingUserById = createAsyncThunk(
  "userSlice/gettingUserById",
  async ({ setLoading }) => {
    try {
      setLoading(true);
      const data = await getUserById();
      console.log(data, "data from thunk")

      if (data.error) {
        toast.error(data.error, { duration: 2000 });
      }
      return data;
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong", { duration: 2000 });
    } finally {
      setLoading(false);
    }
  }
);

export const gettingAllStores = createAsyncThunk(
  "userSlice/gettingAllStores",
  async ({ setLoading }) => {
    try {
      setLoading(true);
      const data = await getAllStores();
      console.log(data, "data from thunk")

      if (data.error) {
        toast.error(data.error, { duration: 2000 });
      }
      return data.stores;
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong", { duration: 2000 });
    } finally {
      setLoading(false);
    }
  }
);

export const gettingAllOrderUsers = createAsyncThunk(
  "userSlice/gettingAllOrderUsers",
  async ({ setLoading }) => {
    try {
      setLoading(true);
      console.log("fetching users from orders:");
      const data = await getAllOrderUsers();
      if (data.error) {
        return toast.error(data.error, { duration: 2000 });
      }
      console.log("fetched users from orders:", data);
      return data.users;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }
);

export const updatingUser = createAsyncThunk(
  "userSlice/updatingUser",
  async ({ setLoading, formData, id }) => {
    try {
      setLoading(true);
      const data = await updateUser({ formData, id });
      console.log(data, "data from thunk")

      if (data.error) {
        toast.error(data.error, { duration: 2000 });
      } else {
        toast.success("User Updated Successfully", { duration: 2000 })
      }
      return data;
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong", { duration: 2000 });
    } finally {
      setLoading(false);
    }
  }
);


export const logout = createAsyncThunk(
  "userSlice/logout",
  async ({ setLogoutLoading }) => {
    try {
      setLogoutLoading(true)
      console.log("Logout user:");
      const data = await logoutUser();
      console.log("user logout");
      if (data.error) {
        return toast.error(data.error, { duration: 2000 });
      } else {
        localStorage?.removeItem('isLoggedIn')
        toast.success('Logout Succesfully!', { duration: 2000 });
      }
      return data;
    } catch (error) {
      console.error(error);
    } finally {
      setLogoutLoading(false)
    }
  }
);

const userSlice = createSlice({
  name: "user",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(doLogin.fulfilled, (state, action) => {
        state.user = action.payload.existingUser;
        state.isLoggedIn = true;
      })
      .addCase(getSessionState.fulfilled, (state, action) => {
        if (action.payload) {
          state.user = action.payload;
          state.isLoggedIn = true;
        } else {
          state.user = {};
          state.isLoggedIn = false;
        }
      })
      .addCase(gettingUserById.fulfilled, (state, action) => {
        state.user = action.payload.user;
      })
      .addCase(gettingAllStores.fulfilled, (state, action) => {
        state.stores = action.payload || [];
      })
      .addCase(gettingAllOrderUsers.fulfilled, (state, action) => {
        state.users = action.payload;
      })
      .addCase(logout.fulfilled, (state, action) => {
        state.user = [];
        state.isLoggedIn = false;
      })
  },
});

export default userSlice.reducer;