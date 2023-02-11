import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// import { setAccessToken } from "../admin/adminSlice";

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({
        // baseUrl: 'https://backend.deerparfum.com',
        // baseUrl: 'https://deer-perfum-backend.vercel.app',
        // baseUrl: 'https://deer-parfume.herokuapp.com',
        // baseUrl: 'https://deer-perfume1.herokuapp.com',
        baseUrl: 'http://localhost:5000',
    }),
    tagTypes: ["projects"],
    endpoints: (builder) => ({
        
        getProjects: builder.query({
            query: (page) => ({
                url: `/products/dash/?${page}`,
                // headers: { authorization: `Bearer ${JSON.parse(sessionStorage.getItem("accessToken"))}` }
            }),
            providesTags: ["projects"]

        }),
        getProject: builder.query({
            query: (productId) => `/products/sing/${productId}`
        }),
        addProject: builder.mutation({
            query: (data) => ({
                url: "/products",
                method: "POST",
                body: data,
                headers: { authorization: `Bearer ${JSON.parse(sessionStorage.getItem("accessToken"))}` }
            }),
            invalidatesTags: ["projects"]
        }),
        editProject: builder.mutation({
            query: (data) => ({
                url: `/products/update`,
                method: "POST",
                body: data,
                headers: { authorization: `Bearer ${JSON.parse(sessionStorage.getItem("accessToken"))}` }
            }),
            invalidatesTags: ["projects"]
        }),
        deleteProject: builder.mutation({
            query: (id) => ({
                url: `/products/delete/${id}`,
                method: "DELETE",
                headers: { authorization: `Bearer ${JSON.parse(sessionStorage.getItem("accessToken"))}` }
            }),
            invalidatesTags: ["projects"]
        }),
        
    }),

});

export const {
    useGetProductsQuery,
    useGetProductQuery,
    useAddProductMutation,
    useEditProductMutation,
    useDeleteProductMutation,
} = apiSlice;