import { API_KEY, API_URL } from "../constants/Api";
import FormData from "form-data";

// API for signin
export const login = async data => {
  return await fetch(API_URL + "login", {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(data)
  })
    .then(response => response.json())
    .catch(err => {
      console.log("this is api error", err);
    });
};

// API for gets moves records for specific token or user
export const moves = token => {
  return fetch(API_URL + "get_move_records", {
    method: "GET",
    headers: getHeaders(token)
  }).then(response => response.json());
};

// API for gets moves records for specific token and move
export const movedetails = (token, id) => {
  return fetch(API_URL + "get_move_details/" + id, {
    method: "GET",
    headers: getHeaders(token)
  }).then(response => response.json());
};

// API for driver to save CONFIRM STATUS in database
export const setConfirmAPI = (token, id) => {
  return fetch(API_URL + "set_confirm_move/" + id + "/receive_pending", {
    method: "GET",
    headers: getHeaders(token)
  }).then(response => response.json());
};

// API for driver to save START time in mobile phone
export const updateMoveDetails = (token, id, time, param) => {
  //If start time received
  let formData = new FormData();
  if (time && param === "start") {
    let formKey = "cost_hourly[" + id + "][start]";
    formData.append(formKey, time);
    return fetch(API_URL + "update_move_details/" + id, {
      method: "PUT",
      body: formData,
      headers: getHeadersForm(token)
    }).then(response => response.json());
  }
  //If start time received
  if (time && param === "stop") {
    let formKey = "cost_hourly[" + id + "][stop]";
    formData.append(formKey, time);
    return fetch(API_URL + "update_move_details/" + id, {
      method: "PUT",
      body: formData,
      headers: getHeadersForm(token)
    }).then(response => response.json());
  }
  //If not passed start neigther stop time
  return fetch(API_URL + "update_move_details/" + id, {
    method: "PUT",
    headers: getHeaders(token)
  }).then(response => response.json());
};

// access API for driver to save STOP time in database
export const setCostHourlyStopAPI = (token, id, stop_time) => {
  return fetch(
    API_URL + "set_cost_hourly_stop/" + id + "?stop_time=" + stop_time,
    {
      method: "GET",
      headers: getHeaders(token)
    }
  ).then(response => response.json());
};

// API for driver to sets TOTAL time in database
export const setCostHourlyTotalAPI = (token, id, total_time) => {
  return fetch(
    API_URL + "set_cost_hourly_total/" + id + "?total_time=" + total_time,
    {
      method: "GET",
      headers: getHeaders(token)
    }
  ).then(response => response.json());
};

// API for driver to sets BREAK time in database
export const setCostHourlyBreakAPI = (token, id, break_time) => {
  return fetch(
    API_URL + "set_cost_hourly_break/" + id + "?break_time=" + break_time,
    {
      method: "GET",
      headers: getHeaders(token)
    }
  ).then(response => response.json());
};

// API to save complete stage
export const setCompleteStageAPI = (token, id) => {
  return fetch(API_URL + "set_complete_stage/" + id, {
    method: "GET",
    headers: getHeaders(token)
  }).then(response => response.json());
};

// API to get payment state
export const getPaymentStateAPI = (token, id) => {
  return fetch(API_URL + "get_payment_state/" + id, {
    method: "GET",
    headers: getHeaders(token)
  }).then(response => response.json());
};

export const mymails = (token, id) => {
  return fetch(
    API_URL + "get_messages" + "?random_number=" + new Date().getTime(),
    {
      method: "GET",
      headers: getHeaders(token)
    }
  ).then(response => response.json());
};

export const staffs = token => {
  return fetch(API_URL + "get_staffs", {
    method: "GET",
    headers: getHeaders(token)
  }).then(response => response.json());
};

export const compose = (token, data) => {
  return fetch(API_URL + "compose_message", {
    method: "POST",
    headers: getHeaders(token),
    body: JSON.stringify(data)
  }).then(response => response.json());
};

getHeaders = token => {
  return {
    Accept: "application/json",
    "Content-Type": "application/json",
    "Api-Key": API_KEY,
    Authorization: "Token token=" + token,
    "Cache-Control": "no-cache, no-store, must-revalidate",
    Pragma: "no-cache",
    Expires: 0
  };
};

getHeadersForm = token => {
  return {
    Accept: "application/json",
    "Content-Type": "multipart/form-data",
    "Api-Key": API_KEY,
    Authorization: "Token token=" + token,
    "Cache-Control": "no-cache, no-store, must-revalidate",
    Pragma: "no-cache",
    Expires: 0
  };
};
