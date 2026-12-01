import {createSlice} from "@reduxjs/toolkit"; 
const slice=createSlice({
    name:"app",
    initialState:{theme:"dark"},
    reducers:{
        toggleTheme(s){
            s.theme=s.theme==="dark"?"light":"dark";
        }
    }
}); 

export const {toggleTheme} = slice.actions; 
export default slice.reducer;
