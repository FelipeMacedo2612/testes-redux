// _redux/slices/interfaceSlice.ts

import { createSlice } from '@reduxjs/toolkit';

interface InterfaceState {
  editVisible: boolean;
  taskVisible: boolean;
}

const initialState: InterfaceState = {
  editVisible: false,
  taskVisible: true,
};

const interfaceSlice = createSlice({
  name: 'interface',
  initialState,
  reducers: {
    toggleEditVisible(state) {
      state.editVisible = !state.editVisible;
    },
    showTask(state) {
      state.taskVisible = true;
      state.editVisible = false;
    },
    showEdit(state) {
      state.taskVisible = false;
      state.editVisible = true; 
    },
  },
});

export const { toggleEditVisible, showTask, showEdit } = interfaceSlice.actions;
export default interfaceSlice.reducer;
