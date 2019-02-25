import FormData from 'form-data';
import { API_OOMOVERS_URL, API_OOMOVERS_KEY } from '../constants/ApiOomovers';

// API for signin
export const login = async (data, company) => {
  if (company === 'oomovers') {
    const loginRespone = await fetch(`${API_OOMOVERS_URL}login`, {
      method: 'POST',
      headers: getHeaders(undefined, API_OOMOVERS_KEY),
      body: JSON.stringify(data),
    });

    const loginResponseJson = await loginRespone.json();
    console.log('LOGIN REPSONSE JSON', loginResponseJson);
    return loginResponseJson;
  }
  return Promise.reject('Invalid company');
};

// API for gets moves records for specific token or user
export const moves = token =>
  fetch(`${API_OOMOVERS_URL}get_move_records`, {
    method: 'GET',
    headers: getHeaders(token, API_OOMOVERS_KEY),
  }).then(response => response.json());

// API for gets pasts moves records for specific token or user
export const pastMoves = token =>
  fetch(`${API_OOMOVERS_URL}get_move_records?mode=past`, {
    method: 'GET',
    headers: getHeaders(token, API_OOMOVERS_KEY),
  }).then(response => response.json());

// API for gets moves records for specific token and move
export const movedetails = (token, id) =>
  fetch(`${API_OOMOVERS_URL}get_move_details/${id}`, {
    method: 'GET',
    headers: getHeaders(token, API_OOMOVERS_KEY),
  }).then(response => response.json());

// API for driver to save CONFIRM STATUS in database
export const setConfirmAPI = (token, id) =>
  fetch(`${API_OOMOVERS_URL}set_confirm_move/${id}/receive_pending`, {
    method: 'GET',
    headers: getHeaders(token, API_OOMOVERS_KEY),
  }).then(response => response.json());

// API for driver to save START time in mobile phone

export const updateMoveDetails = (token, moveId, fieldsToUpdate) => {
  // If start time received
  const formData = new FormData();
  fieldsToUpdate.forEach((obj) => {
    formData.append(obj.fieldId, obj.value);
  });

  return fetch(`${API_OOMOVERS_URL}update_move_details/${moveId}`, {
    method: 'PUT',
    body: formData,
    headers: getHeadersForm(token, API_OOMOVERS_KEY),
  }).then(response => response.json());
};

// API to save complete stage
export const setCompleteStageAPI = (token, id) => {
  const formData = new FormData();
  formData.append('stage_name', 'Complete');
  return fetch(`${API_OOMOVERS_URL}update_move_stage/${id}`, {
    method: 'POST',
    body: formData,
    headers: getHeadersForm(token, API_OOMOVERS_KEY),
  }).then(response => response.json());
};

// API to get payment state
export const getPaymentStateAPI = (token, id) =>
  fetch(`${API_URL}get_payment_state/${id}`, {
    method: 'GET',
    headers: getHeaders(token, API_OOMOVERS_KEY),
  }).then(response => response.json());

const getHeaders = (token, API_KEY) => ({
  Accept: 'application/json',
  'Content-Type': 'application/json',
  'Api-Key': API_KEY,
  Authorization: `Token token=${token}`,
  'Cache-Control': 'no-cache, no-store, must-revalidate',
  Pragma: 'no-cache',
  Expires: 0,
});

const getHeadersForm = (token, API_KEY) => ({
  Accept: 'application/json',
  'Content-Type': 'multipart/form-data',
  'Api-Key': API_KEY,
  Authorization: `Token token=${token}`,
  'Cache-Control': 'no-cache, no-store, must-revalidate',
  Pragma: 'no-cache',
  Expires: 0,
});
