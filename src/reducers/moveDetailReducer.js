import { 
	SET_CONFIRM_DATA_SUCCESS,
	SET_COST_HOURLY_START_DATA_SUCCESS,
	SET_COST_HOURLY_START_DATA_INIT,
	SET_CONFIRM_DATA_INIT,
	SET_COST_HOURLY_STOP_DATA_SUCCESS,
	SET_COST_HOURLY_STOP_DATA_INIT,
	SET_COST_HOURLY_TOTAL_DATA_SUCCESS,
	SET_COST_HOURLY_TOTAL_DATA_INIT,
	SET_COST_HOURLY_BREAK_DATA_SUCCESS,
	SET_COST_HOURLY_BREAK_DATA_INIT,
	SET_COMPLETE_STAGE_DATA_SUCCESS,
	SET_COMPLETE_STAGE_DATA_INIT,
	GET_PAYMENT_STATE_DATA_SUCCESS
} from '../constants/ActionType';

const initialState = {
	data: [],
	isFetching: false,
	error: false,
	confirmResult: null,
	costHourlyStartResult: null,
	costHourlyStopResult: null,
	costHourlyTotalResult: null,
	costHourlyBreakResult: null,
	payment: null
}

export default moveDetailsReducer = (state = initialState, action) => {
	if(action.item == 'MOVEDETAIL') {
		switch(action.type){
			case 'FETCHING_DATA': 
				return {
					...state,
					data: [],
					isFetching: true
				}
			case 'FETCHING_DATA_SUCCESS':
				return {
					...state,
					data: action.data,
					isFetching: false,
					error: null
				}
			case 'FETCHING_DATA_ERROR':
				return {
					...state,
					error: action.error,
					isFetching: false
				}
			case 'FETCHING_DATA_FAILURE': 
				return {
					...state,
					error: 'Server Error',
					isFetching: false
				}
			case SET_CONFIRM_DATA_SUCCESS:
				return {
					...state,
					confirmResult: action.data
				}
			case SET_CONFIRM_DATA_INIT:
				return {
					...state,
					confirmResult: action.data
				}
			case SET_COST_HOURLY_START_DATA_SUCCESS:
				return {
					...state,
					costHourlyStartResult: action.data,
				}
			case SET_COST_HOURLY_START_DATA_INIT:
				return {
					...state,
					costHourlyStartResult: null,
				}
			case SET_COST_HOURLY_STOP_DATA_SUCCESS:
				return {
					...state,
					costHourlyStopResult: action.data,
				}
			case SET_COST_HOURLY_STOP_DATA_INIT:
				return {
					...state,
					costHourlyStopResult: null,
				}
			case SET_COST_HOURLY_TOTAL_DATA_SUCCESS:
				return {
					...state,
					costHourlyTotalResult: action.data,
				}
			case SET_COST_HOURLY_TOTAL_DATA_INIT:
				return {
					...state,
					costHourlyTotalResult: null,
				}
			case SET_COST_HOURLY_BREAK_DATA_SUCCESS:
				return {
					...state,
					costHourlyBreakResult: action.data,
				}
			case SET_COST_HOURLY_BREAK_DATA_INIT:
				return {
					...state,
					costHourlyBreakResult: null,
				}
			case SET_COMPLETE_STAGE_DATA_SUCCESS:
				return {
					...state,
					completeStageResult: action.data,
				}
			case SET_COMPLETE_STAGE_DATA_INIT:
				return {
					...state,
					completeStageResult: null,
				}
			case GET_PAYMENT_STATE_DATA_SUCCESS:
				return {
					...state,
					payment: action.data,
				}
			default:
				return state
		}
	}
	else {
		return state;
	}
}