import { AsyncStorage } from 'react-native';
import { login } from '../../api';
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

export const getDataSuccess = (item, data = null) => ({
  type: FETCHING_DATA_SUCCESS,
  item,
  data,
});

export const getDataError = (item, error) => ({
  type: FETCHING_DATA_ERROR,
  item,
  error,
});

export const getDataFailure = (item, reason) => ({
  type: FETCHING_DATA_FAILURE,
  item,
  reason,
});

export const loginAction = (credentials, company, navigate) => async (dispatch) => {
  dispatch(getData('LOGIN'));

  login(credentials, company)
    .then(async (response) => {
      if (response.status == 'ok') {
        dispatch(getDataSuccess('LOGIN'));
        try {
          await AsyncStorage.setItem('access_token', response.token);
          await AsyncStorage.setItem('company', company);
          await AsyncStorage.setItem('current_email', credentials.email);
          await AsyncStorage.setItem('current_password', credentials.password);
          await AsyncStorage.setItem('current_username', response.user.name);
          await AsyncStorage.setItem('user_id', response.user.id.toString());
          await AsyncStorage.setItem('permissions', JSON.stringify(response.permissions))
          navigate('Moves');
        } catch (e) {
          console.log('ERORR LOCAL STORAGE', e);
        }
      } else {
        dispatch(getDataError('LOGIN', response.error));
      }
    })
    .catch((err) => {
      console.log('ERRO ON LOGIN', err);
      dispatch(getDataFailure('LOGIN', err));
    });
};
