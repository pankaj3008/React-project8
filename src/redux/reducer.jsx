
import { FETCHFAILED, FETCHLOADING, FETCHSUCCESS } from "./action";




const initialState = {
    loading :false,
    data:[],
    error:"",
}


export function Reducer(state = initialState, action){

    switch(action.type){
        case FETCHLOADING:
            return {...state, loading: true};

        case FETCHSUCCESS:
            return {...state, loading:false, data: action.payload};

        case FETCHFAILED:
            return {...state, loading:false, error:action.payload};

        default:
            return state;
    }
}