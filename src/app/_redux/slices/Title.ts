import { createSlice } from "@reduxjs/toolkit";

interface InterfaceTitle {
    title: string
}

const initialState: InterfaceTitle = {
    title: ''
}

const interfaceSlice = createSlice({
    name: 'titleInterface', 
    initialState,
    reducers: {
        setTitle(state, action) {
            const title = action.payload
            state.title = title
        }
    }
})

export const {setTitle} = interfaceSlice.actions
export default interfaceSlice.reducer