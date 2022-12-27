import { configureStore } from '@reduxjs/toolkit';
import { apiSlice } from "../features/api/apiSlice";
// import adminReducer from "../features/admin/adminSlice";
// import filtersReducer from "../features/filters/filtersSlice";

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    // admin: adminReducer,
    // filters: filtersReducer,
  },
  middleware: (getDefultMiddlewares) => getDefultMiddlewares().concat(apiSlice.middleware),
});
