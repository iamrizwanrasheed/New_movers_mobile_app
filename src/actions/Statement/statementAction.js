import {AsyncStorage} from 'react-native';
import {getStatement} from '../../api';
import {
    FETCHING_DATA,
    FETCHING_DATA_SUCCESS,
    FETCHING_DATA_ERROR,
    FETCHING_DATA_FAILURE,
} from '../../constants/ActionType';

export const getData = item => ({
    type: FETCHING_DATA,
    item,
});

export const getDataSuccess = (item, data = null, firstTodayIndex) => ({
    type: FETCHING_DATA_SUCCESS,
    item,
    data,
    firstTodayIndex,
});

export const getDataError = (item, error) => ({
    type: FETCHING_DATA_ERROR,
    item,
    error,
});

export const getDataFailure = item => ({
    type: FETCHING_DATA_FAILURE,
    item,
});


export const statementAction = navigate => async (dispatch) => {
    dispatch(getData('STATEMENT'));
    AsyncStorage.getItem('access_token', (err, token) => {
        AsyncStorage.getItem('company', (err, company) => {
            AsyncStorage.getItem('user_id', (err, user_id) => {
                getStatement(token, company, user_id)
                    .then((response) => {
                        console.log('RESPONSE HERE', response);
                        if (response.status == 'ok') {
                            // todo uncomment after debug
                            // todo parse and add to state
                            // const firstTodayIndex = response.move_records.findIndex(
                            //     getFirstTodayIndex,
                            // );
                            dispatch(
                                getDataSuccess('STATEMENT', [], []),
                            );
                        } else {
                            dispatch(getDataError('STATEMENT', response.error));
                            // todo uncomment after debug
                            // AsyncStorage.removeItem('access_token', (err, token) => {
                            //     navigate('Login');
                            // });
                        }
                    })
                    .catch((err) => {
                        dispatch(getDataFailure('STATEMENT'));
                    });
            });
        });
    });
};
