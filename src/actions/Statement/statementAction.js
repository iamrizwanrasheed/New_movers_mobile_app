import { AsyncStorage } from 'react-native';
import { getStatement } from '../../api';
import { getFirstTodayIndex } from '../../utils/helperFunction';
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

const getPreDate = () => {
  var pre = new Date();
  pre.setDate(pre.getDate() - 30);
  console.warn('pre ' + pre);

  /////////////////
  var dd2 = pre.getDate();
  var mm2 = pre.getMonth() + 1; //January is 0!
  
  var yyyy2 = pre.getFullYear();
  if (dd2 < 10) {
      dd2 = '0' + dd2;
  }
  if (mm2 < 10) {
      mm2 = '0' + mm2;
  } 
  return (yyyy2 + '/' + (mm2) + '/' + dd2);
}
const getCurrentDate = () => {
  var today = new Date();
  console.warn('today '+today);
  var dd = today.getDate();
  var mm = today.getMonth() + 1; //January is 0!
  var yyyy = today.getFullYear();
  if (dd < 10) {
      dd = '0' + dd;
  }
  if (mm < 10) {
      mm = '0' + mm;
  }
  return (yyyy + '/' + (mm) + '/' + dd);
}


export const statementAction = navigate => async (dispatch) => {
  dispatch(getData('STATEMENT'));
  AsyncStorage.getItem('access_token', (err, token) => {
    AsyncStorage.getItem('company', (err, company) => {
      AsyncStorage.getItem('user_id', (err, user_id) => {
 
        console.warn('pre ' + getPreDate());
       console.warn('today '+getCurrentDate());
        getStatement(token, company, user_id,getPreDate(), getCurrentDate())
          .then((response) => {
            console.log('RESPONSE HERE', response);
            if (response.status == 'ok') {
              // todo uncomment after debug
              // todo parse and add to state
              // const firstTodayIndex = response.data.findIndex(
              //     getFirstTodayIndex,
              // );

              // console.warn("-----------------------", response)
              dispatch(
                getDataSuccess('STATEMENT', response.data, []),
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
