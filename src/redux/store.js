import { createStore } from "redux";
import { Reducer } from "./reducer";
// import { Reducer } from "./reducer";



export let store = createStore(Reducer)

console.log(store.getState());