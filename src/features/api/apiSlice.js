import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// import { setAccessToken } from "../admin/adminSlice";

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://backend.deerparfum.com',
        // baseUrl: 'https://deer-perfum-backend.vercel.app',
        // baseUrl: 'https://deer-parfume.herokuapp.com',
        // baseUrl: 'https://deer-perfume1.herokuapp.com',
        // baseUrl: 'http://localhost:5000',
    }),
    tagTypes: ["products", "coupon", "orders", "sliders"],
    endpoints: (builder) => ({
        
        getProducts: builder.query({
            query: (page) => ({
                url: `/products/dash/?${page}`,
                headers: { authorization: `Bearer ${JSON.parse(sessionStorage.getItem("accessToken"))}` }
            }),
            providesTags: ["products"]

        }),
        getProduct: builder.query({
            query: (productId) => `/products/sing/${productId}`
        }),
        addProduct: builder.mutation({
            query: (data) => ({
                url: "/products",
                method: "POST",
                body: data,
                headers: { authorization: `Bearer ${JSON.parse(sessionStorage.getItem("accessToken"))}` }
            }),
            invalidatesTags: ["products"]
        }),
        editProduct: builder.mutation({
            query: (data) => ({
                url: `/products/update`,
                method: "POST",
                body: data,
                headers: { authorization: `Bearer ${JSON.parse(sessionStorage.getItem("accessToken"))}` }
            }),
            invalidatesTags: ["products"]
        }),
        deleteProduct: builder.mutation({
            query: (id) => ({
                url: `/products/delete/${id}`,
                method: "DELETE",
                headers: { authorization: `Bearer ${JSON.parse(sessionStorage.getItem("accessToken"))}` }
            }),
            invalidatesTags: ["products"]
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