/* eslint-disable camelcase */
import FormData from "form-data";

import {
  API_OOMOVERS_URL,
  API_OOMOVERS_KEY,
  API_GLOBAL_OOMOVERS_URL,
  API_OOMOVERS_CUSTOM_URL,
  API_OTHER_COMPANY_KEY
  // API_GLOBAL_OOMOVERS_CUSTOM_URL
} from "../constants/ApiOomovers";
import { API_TEST1_URL, API_TEST1_KEY } from "../constants/ApiTest1";
import { API_TEST2_URL, API_TEST2_KEY } from "../constants/ApiTest2";
import { AsyncStorage } from "react-native";

const getHeaders = (token, API_KEY) => ({
  Accept: "application/json",
  "Content-Type": "application/json",
  "Api-Key": API_KEY,
  Authorization: `Token token=${token}`,
  "Cache-Control": "no-cache, no-store, must-revalidate",
  Pragma: "no-cache",
  Expires: 0
});

const getHeadersForm = (token, API_KEY) => ({
  Accept: "application/json",
  "Content-Type": "multipart/form-data",
  "Api-Key": API_KEY,
  Authorization: `Token token=${token}`,
  "Cache-Control": "no-cache, no-store, must-revalidate",
  Pragma: "no-cache",
  Expires: 0
});

// API for signin
export const login = async (data, company) => {
  function testResult(result) {
    if (result.error && result.status && result.status === "fail") {
      return Promise.reject(new Error(`Invalid credentials`));
    }

    return result;
  }

  const { email, password } = data;
  if (!email || !password) {
    return Promise.reject(new Error("Do not leave empty fields"));
  }

  if (company === "oomovers") {
    try {
      const loginRespone = await fetch(`${API_OOMOVERS_URL}login`, {
        method: "POST",
        headers: getHeaders(undefined, API_OOMOVERS_KEY),
        body: JSON.stringify(data)
      });
      const loginResponseJson = await loginRespone.json();

      return testResult(loginResponseJson);
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  if (company === "test1") {
    const loginRespone = await fetch(`${API_TEST1_URL}login`, {
      method: "POST",
      headers: getHeaders(undefined, API_TEST1_KEY),
      body: JSON.stringify(data)
    });
    const loginResponseJson = await loginRespone.json();
    return loginResponseJson;
  }

  if (company === "test2") {
    const loginRespone = await fetch(`${API_TEST2_URL}login`, {
      method: "POST",
      headers: getHeaders(undefined, API_TEST2_KEY),
      body: JSON.stringify(data)
    });

    const loginResponseJson = await loginRespone.json();
    return loginResponseJson;
  }

  if (company !== "oomovers" && company !== "test1" && company !== "test2") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      const customUrl = API_OOMOVERS_CUSTOM_URL(company);
      const loginRespone = await fetch(`${customUrl}login`, {
        method: "POST",
        headers: getHeaders(undefined, other_company_key),
        body: JSON.stringify(data)
      });
      const loginResponseJson = await loginRespone.json();

      return testResult(loginResponseJson);
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject(new Error("Invalid company"));
};

// API for company validation
export const companyValidation = async company => {
  if (!company || company === "") {
    return Promise.reject(new Error("Do not leave empty field"));
  }

  // here you should check in a url whether or not the company exists

  if (company === "oomovers") {
    return Promise.resolve(true);
  }

  try {
    const companyResponse = await fetch(
      `${API_OOMOVERS_URL}get_api_keys?account_subdomain=${company}`,
      {
        method: "GET",
        headers: getHeaders(undefined, API_OOMOVERS_KEY)
      }
    );

    if (companyResponse.status === 200 && companyResponse.ok) {
      const credentials = await companyResponse.json();

      await AsyncStorage.setItem("API_OTHER_COMPANY_KEY", credentials.api_key);
      return Promise.resolve(true);
    } else {
      return Promise.reject(new Error("Invalid company"));
    }
  } catch (err) {
    console.log(err);
  }

  return Promise.reject(new Error("Invalid company"));
};

// API for gets moves records for specific token or user
export const moves = async (token, company) => {
  if (company === "oomovers") {
    return fetch(`${API_OOMOVERS_URL}get_move_records`, {
      method: "GET",
      headers: getHeaders(token, API_OOMOVERS_KEY)
    }).then(response => response.json());
  }

  if (company === "test1") {
    return fetch(`${API_TEST1_URL}get_move_records`, {
      method: "GET",
      headers: getHeaders(token, API_TEST1_KEY)
    }).then(response => response.json());
  }

  if (company === "test2") {
    return fetch(`${API_TEST2_URL}get_move_records`, {
      method: "GET",
      headers: getHeaders(token, API_TEST2_KEY)
    }).then(response => response.json());
  }

  if (company !== "oomovers" && company !== "test1" && company !== "test2") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      const customUrl = API_OOMOVERS_CUSTOM_URL(company);
      return fetch(`${customUrl}get_move_records`, {
        method: "GET",
        headers: getHeaders(token, other_company_key)
      }).then(response => response.json());
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject("Invalid company");
};

// API for gets pasts moves records for specific token or user
export const pastMoves = async (token, company) => {
  if (company === "oomovers") {
    return fetch(`${API_OOMOVERS_URL}get_move_records?mode=past`, {
      method: "GET",
      headers: getHeaders(token, API_OOMOVERS_KEY)
    }).then(response => response.json());
  }

  if (company === "test1") {
    return fetch(`${API_TEST1_URL}get_move_records?mode=past`, {
      method: "GET",
      headers: getHeaders(token, API_TEST1_KEY)
    }).then(response => response.json());
  }

  if (company === "test2") {
    return fetch(`${API_TEST2_URL}get_move_records?mode=past`, {
      method: "GET",
      headers: getHeaders(token, API_TEST2_KEY)
    }).then(response => response.json());
  }

  if (company !== "oomovers" && company !== "test1" && company !== "test2") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      const customUrl = API_OOMOVERS_CUSTOM_URL(company);
      return fetch(`${customUrl}get_move_records?mode=past`, {
        method: "GET",
        headers: getHeaders(token, other_company_key)
      }).then(response => response.json());
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject("Invalid company");
};

// API for gets statement records for specific token or user
export const getStatement = async (
  token,
  company,
  userId,
  startDate,
  endDate
) => {
  console.log(startDate, endDate);
  if (company === "oomovers") {
    return fetch(
      `${API_GLOBAL_OOMOVERS_URL}get_statements/?report_calendar_start=${startDate}&report_calendar_end=${endDate}&user_id=${userId}`,
      {
        method: "GET",
        headers: getHeaders(token, API_OOMOVERS_KEY)
      }
    ).then(response => response.json());
  }

  if (company === "test1") {
    return fetch(
      `${API_TEST1_URL}fill_table_statements_report.json/?report_calendar_start=2001/08/19&report_calendar_end=2019/09/18&user_id=${userId}`,
      {
        method: "GET",
        headers: getHeaders(token, API_TEST1_KEY)
      }
    ).then(response => response.json());
  }

  if (company === "test2") {
    return fetch(
      `${API_TEST2_URL}fill_table_statements_report.json/?report_calendar_start=2001/08/19&report_calendar_end=2019/09/18&user_id=${userId}`,
      {
        method: "GET",
        headers: getHeaders(token, API_TEST2_KEY)
      }
    ).then(response => response.json());
  }

  if (company !== "oomovers" && company !== "test1" && company !== "test2") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      const customUrl = API_OOMOVERS_CUSTOM_URL(company);
      return fetch(
        `${customUrl}fill_table_statements_report.json/?report_calendar_start=${startDate}&report_calendar_end=${endDate}&user_id=${userId}`,
        {
          method: "GET",
          headers: getHeaders(token, other_company_key)
        }
      ).then(response => response.json());
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject("Invalid company");
};

// API for gets moves records for specific token and move
export const movedetails = async (token, company, id) => {
  if (company === "oomovers") {
    return fetch(`${API_OOMOVERS_URL}get_move_details/${id}?env=test`, {
      method: "GET",
      headers: getHeaders(token, API_OOMOVERS_KEY)
    }).then(response => response.json());
  }

  if (company === "test1") {
    return fetch(`${API_TEST1_URL}get_move_details/${id}?env=test`, {
      method: "GET",
      headers: getHeaders(token, API_TEST1_KEY)
    }).then(response => response.json());
  }

  if (company === "test2") {
    return fetch(`${API_TEST2_URL}get_move_details/${id}?env=test`, {
      method: "GET",
      headers: getHeaders(token, API_TEST2_KEY)
    }).then(response => response.json());
  }

  if (company !== "oomovers" && company !== "test1" && company !== "test2") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      const customUrl = API_OOMOVERS_CUSTOM_URL(company);
      return fetch(`${customUrl}get_move_details/${id}?env=test`, {
        method: "GET",
        headers: getHeaders(token, other_company_key)
      }).then(response => response.json());
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject("Invalid company");
};

// API for driver to save CONFIRM STATUS in database
export const setConfirmAPI = async (token, company, id) => {
  if (company === "oomovers") {
    return fetch(`${API_OOMOVERS_URL}set_confirm_move/${id}/receive_pending`, {
      method: "GET",
      headers: getHeaders(token, API_OOMOVERS_KEY)
    }).then(response => response.json());
  }

  if (company === "test1") {
    return fetch(`${API_TEST1_URL}set_confirm_move/${id}/receive_pending`, {
      method: "GET",
      headers: getHeaders(token, API_TEST1_KEY)
    }).then(response => response.json());
  }

  if (company === "test2") {
    return fetch(`${API_TEST2_URL}set_confirm_move/${id}/receive_pending`, {
      method: "GET",
      headers: getHeaders(token, API_TEST2_KEY)
    }).then(response => response.json());
  }

  if (company !== "oomovers" && company !== "test1" && company !== "test2") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      const customUrl = API_OOMOVERS_CUSTOM_URL(company);
      return fetch(`${customUrl}set_confirm_move/${id}/receive_pending`, {
        method: "GET",
        headers: getHeaders(token, other_company_key)
      }).then(response => response.json());
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject("Invalid company");
};

// API for driver to save START time in mobile phone

export const updateMoveDetails = async (
  token,
  company,
  moveId,
  fieldsToUpdate,
  params
) => {
  // concatenate params in the array and add & between them
  params = params.join("&");
  // If start time received
  const formData = new FormData();
  fieldsToUpdate.forEach(obj => {
    formData.append(obj.fieldId, obj.value);
  });

  if (company === "oomovers") {
    return fetch(`${API_OOMOVERS_URL}update_move_details/${moveId}?${params}`, {
      method: "PUT",
      body: formData,
      headers: getHeadersForm(token, API_OOMOVERS_KEY)
    }).then(response => response.json());
  }

  if (company === "test1") {
    return fetch(`${API_TEST1_URL}update_move_details/${moveId}?${params}`, {
      method: "PUT",
      body: formData,
      headers: getHeadersForm(token, API_TEST1_KEY)
    }).then(response => response.json());
  }

  if (company === "test2") {
    return fetch(`${API_TEST2_URL}update_move_details/${moveId}?${params}`, {
      method: "PUT",
      body: formData,
      headers: getHeadersForm(token, API_TEST2_KEY)
    }).then(response => response.json());
  }

  if (company !== "oomovers" && company !== "test1" && company !== "test2") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      const customUrl = API_OOMOVERS_CUSTOM_URL(company);
      const response = await fetch(
        `${customUrl}update_move_details/${moveId}?${params}`,
        {
          method: "PUT",
          body: formData,
          headers: getHeadersForm(token, other_company_key)
        }
      );
      //.then(response => response.json());

      // console.log(response);
      return response.json();
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject("Invalid company");
};

// API to save complete stage
export const setCompleteStageAPI = async (token, company, id) => {
  const formData = new FormData();
  formData.append("stage_name", "Complete");
  if (company === "oomovers") {
    return fetch(`${API_OOMOVERS_URL}update_move_stage/${id}`, {
      method: "POST",
      body: formData,
      headers: getHeadersForm(token, API_OOMOVERS_KEY)
    }).then(response => response.json());
  }

  if (company === "test1") {
    return fetch(`${API_TEST1_URL}update_move_stage/${id}`, {
      method: "POST",
      body: formData,
      headers: getHeadersForm(token, API_TEST1_KEY)
    }).then(response => response.json());
  }

  if (company === "test2") {
    return fetch(`${API_TEST2_URL}update_move_stage/${id}`, {
      method: "POST",
      body: formData,
      headers: getHeadersForm(token, API_TEST2_KEY)
    }).then(response => response.json());
  }

  if (company !== "oomovers" && company !== "test1" && company !== "test2") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      const customUrl = API_OOMOVERS_CUSTOM_URL(company);
      return fetch(`${customUrl}update_move_stage/${id}`, {
        method: "POST",
        body: formData,
        headers: getHeadersForm(token, other_company_key)
      }).then(response => response.json());
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject("Invalid company");
};

export const setSendInvoiceStageAPI = async (
  token,
  company,
  moveId,
  payNow
) => {
  const formData = new FormData();
  formData.append("send_pay_now_email", payNow);
  formData.append("stage_name", "Invoice");
  if (company === "oomovers") {
    return fetch(`${API_OOMOVERS_URL}update_move_stage/${moveId}`, {
      method: "POST",
      body: formData,
      headers: getHeadersForm(token, API_OOMOVERS_KEY)
    }).then(response => response.json());
  }

  if (company === "test1") {
    return fetch(`${API_TEST1_URL}update_move_stage/${moveId}`, {
      method: "POST",
      body: formData,
      headers: getHeadersForm(token, API_TEST1_KEY)
    }).then(response => response.json());
  }

  if (company === "test2") {
    return fetch(`${API_TEST2_URL}update_move_stage/${moveId}`, {
      method: "POST",
      body: formData,
      headers: getHeadersForm(token, API_TEST2_KEY)
    }).then(response => response.json());
  }

  if (company !== "oomovers" && company !== "test1" && company !== "test2") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      const customUrl = API_OOMOVERS_CUSTOM_URL(company);
      return fetch(`${customUrl}update_move_stage/${moveId}`, {
        method: "POST",
        body: formData,
        headers: getHeadersForm(token, other_company_key)
      }).then(response => response.json());
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject("Invalid company");
};

// API to get payment state
// export const getPaymentStateAPI = (token, id) =>
//  fetch(`${API_URL}get_payment_state/${id}`, {
//    method: "GET",
//    headers: getHeaders(token, API_OOMOVERS_KEY)
//  }).then(response => response.json());
