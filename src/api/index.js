import FormData from 'form-data';
import { API_KEY, API_URL } from '../constants/Api';

// API for signin
export const login = async data => await fetch(`${API_URL  }login`, {
  method: 'POST',
  headers: getHeaders(),
  body: JSON.stringify(data),
})
  .then(response => response.json())
  .catch((err) => {
    console.log('this is api error', err);
  });

// API for gets moves records for specific token or user
export const moves = token => fetch(`${API_URL  }get_move_records`, {
  method: 'GET',
  headers: getHeaders(token),
}).then(response => response.json());

// API for gets pasts moves records for specific token or user
export const pastMoves = token => fetch(`${API_URL  }get_move_records?mode=past`, {
  method: 'GET',
  headers: getHeaders(token),
}).then(response => response.json());

// API for gets moves records for specific token and move
export const movedetails = (token, id) => fetch(`${API_URL  }get_move_details/${  id}`, {
  method: 'GET',
  headers: getHeaders(token),
}).then(response => response.json());

// API for driver to save CONFIRM STATUS in database
export const setConfirmAPI = (token, id) => fetch(`${API_URL  }set_confirm_move/${  id  }/receive_pending`, {
  method: 'GET',
  headers: getHeaders(token),
}).then(response => response.json());

// API for driver to save START time in mobile phone

export const updateMoveDetails = (token, moveId, fieldsToUpdate) => {
  // If start time received
  const formData = new FormData();
  fieldsToUpdate.forEach((obj) => {
    formData.append(obj.fieldId, obj.value);
  });

  return fetch(`${API_URL}update_move_details/${moveId}`, {
    method: 'PUT',
    body: formData,
    headers: getHeadersForm(token),
  }).then(response => response.json());
};

// API to save complete stage
export const setCompleteStageAPI = (token, id) => {
  const formData = new FormData();
  formData.append('stage_name', 'Complete');
  return fetch(`${API_URL }update_move_stage/${id}`, {
    method: 'POST',
    body: formData,
    headers: getHeadersForm(token),
  }).then(response => response.json());
};

// API to get payment state
export const getPaymentStateAPI = (token, id) => fetch(`${API_URL  }get_payment_state/${  id}`, {
  method: 'GET',
  headers: getHeaders(token),
}).then(response => response.json());

getHeaders = token => ({
  Accept: 'application/json',
  'Content-Type': 'application/json',
  'Api-Key': API_KEY,
  Authorization: 'Token token=' + token,
  'Cache-Control': 'no-cache, no-store, must-revalidate',
  Pragma: 'no-cache',
  Expires: 0,
});

getHeadersForm = token => ({
  Accept: 'application/json',
  'Content-Type': 'multipart/form-data',
  'Api-Key': API_KEY,
  Authorization: 'Token token=' + token,
  'Cache-Control': 'no-cache, no-store, must-revalidate',
  Pragma: 'no-cache',
  Expires: 0,
});
