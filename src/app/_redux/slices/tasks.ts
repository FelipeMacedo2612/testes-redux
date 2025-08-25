    import { createSlice, PayloadAction } from "@reduxjs/toolkit";

    // import { stat } from "fs";

    interface Tasks {
        id: number,
        name: string,
        hour: string
        title: string;
    }

    const initialState: Tasks[] = []

    const tasksSlice = createSlice({
        name: 'tasks',
        initialState,
        reducers: {
            setNewTasks(state, action: PayloadAction<Omit<Tasks, 'id'>>) {
                const newData = {
                    ...action.payload,
                    id: state.length + 1
                }
                state.push(newData)
            },
        }
    })

    export const { setNewTasks } = tasksSlice.actions
    export default tasksSlice.reducer
