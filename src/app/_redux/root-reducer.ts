import { combineReducers } from "redux";
import taskSlice from './slices/tasks'
import EditOuTask from './slices/EditOuTask'
import Title from './slices/Title'

const rootReducer = combineReducers({
    tasks: taskSlice,
    editOrTask: EditOuTask,
    titleReducer: Title
})

export default rootReducer
export type Rootstate = ReturnType <typeof rootReducer>