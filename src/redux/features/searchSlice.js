import { createSlice } from "@reduxjs/toolkit";

export const searchSlice = createSlice({
    name: "search",
    initialState: {
        query: '',
        results: [],
        loading: false,
        error: null,
        page: 1
    },

    reducers: {
        setQuery: (state, action) => {
            state.query = action.payload
        },

        setResults: (state, action) => {
            state.results = action.payload
            state.loading = false // this means loading is completed results are displayed
        },

        setLoading: (state) => {
            state.loading = true
            state.error = null;
        },

        setError: (state, action) => {
            state.error = action.payload
            state.loading = false
        },

        pageIncrement: (state) => {
            state.page += 1
        },

        pageDecrement: (state) =>{
            state.page -= 1
        },

        setReset: (state) => {
            state.page = 1;
        },

        clearResults: (state) => {
            state.results = []
        }

    }
});

export const { setQuery, setResults, setLoading, clearResults, setError, pageIncrement, setReset, pageDecrement } = searchSlice.actions;
export default searchSlice.reducer;