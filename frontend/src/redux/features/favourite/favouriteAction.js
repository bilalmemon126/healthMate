import { createAsyncThunk } from "@reduxjs/toolkit"

export const getFavouriteProducts = createAsyncThunk('getFavouriteProducts', async (data, {rejectWithValue}) => {
    try{
        const response = await fetch(`http://localhost:3001/favourite/${localStorage.getItem("userId")}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include"
        })
        if(!response.ok){
            const error = await response.json()
            console.log(error.message)
            return rejectWithValue(error)
        }
        const result = await response.json()
        return result
    }
    catch(error){
        console.log("error", error)
        return rejectWithValue(error)
    }
})


export const addFavouriteProducts = createAsyncThunk('addFavouriteProducts', async (data, {rejectWithValue}) => {
    try{
        const response = await fetch(`http://localhost:3001/favourite/${data}/${localStorage.getItem("userId")}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include"
        })
        if(!response.ok){
            const error = await response.json()
            console.log(error.message)
            return rejectWithValue(error.message)
        }
        const result = await response.json()
        return result
    }
    catch(error){
        console.log("error", error)
        return rejectWithValue(error)
    }
})