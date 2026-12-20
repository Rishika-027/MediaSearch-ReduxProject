import { createSlice } from "@reduxjs/toolkit";

export const searchSlice = createSlice({
    name:"search",
    initialState :{
        query:'',
        results:[],
        loading:false,
        error:null
    },

    reducers:{
        setQuery:(state,action)=>{
            state.query=action.payload
        },

        setResults:(state,action)=>{
            state.results = action.payload
            state.loading = false // this means loading is completed results are displayed
        },

        setLoading:(state)=>{
            state.loading = true
            state.error = null;
        },

        setError:(state,action)=>{
            state.error=action.payload
            state.loading=false
        },

        clearResults:(state,action)=>{
            state.results = []
        }

    }
});

export const {setQuery, setResults, setLoading, clearResults, setError} = searchSlice.actions;
export default searchSlice.reducer;