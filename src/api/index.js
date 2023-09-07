/* eslint-disable camelcase */
// import { AsyncStorage } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import FormData from "form-data";
import axios from "axios";

import {
  API_OOMOVERS_KEY,
  API_OOMOVERS_CUSTOM_URL,
  DOMAIN,
  API_CUSTOMER_CUSTOM_URL
} from "../constants/ApiOomovers";

import cities from "./city_locations.json";
import { navigate } from "../nav/RootNavigation";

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

//API for forgot password
export const send_password_email = async data => {
  function testResult(result) {
    if (result.error && result.status && result.status === "fail") {
      if (result.error === "Invalid email or password") {
        return Promise.reject(new Error(result.error));
      }
      return Promise.reject(new Error(`An unexpected error has occurred`));
    }
    if (Array.isArray(result.errors) && result.errors.length === 1) {
      return Promise.reject(new Error(`${result.errors[0].detail}`));
    }
    return Promise.resolve(result);
  }

  let company = await AsyncStorage.getItem("company");
  company = company.trim();

  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  if (company === "oomovers") {
    try {
      const resetPasswordResponse = await fetch(
        `${customUrl}send_forgot_password_email`,
        {
          method: "POST",
          headers: getHeaders(undefined, API_OOMOVERS_KEY),
          body: JSON.stringify(data)
        }
      );

      const resetPasswordResponseJson = await resetPasswordResponse.json();

      return testResult(resetPasswordResponseJson);
    } catch (err) {
      return Promise.reject(new Error(`An unexpected error has occurred`));
    }
  } else {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );
    try {
      const resetPasswordResponse = await fetch(
        `${customUrl}send_forgot_password_email`,
        {
          method: "POST",
          headers: getHeaders(undefined, other_company_key),
          body: JSON.stringify(data)
        }
      );

      const resetPasswordResponseJson = await resetPasswordResponse.json();
      if (resetPasswordResponseJson.status === "ok")
        alert(resetPasswordResponseJson.message);
      else return testResult(resetPasswordResponseJson);
    } catch (err) {
      return Promise.reject(new Error(`An unexpected error has occurred`));
    }
  }
};

// API for signin
export const login = async (data, company, nav) => {
  async function testResult(result) {
    if (result.error && result.status && result.status === "fail") {
      // console.log(result.error);
      if (result.error === "Invalid email or password") {
        return Promise.reject(new Error(result.error));
      }

      return Promise.reject(new Error(`An unexpected error has occurred`));
    }

    if (Array.isArray(result.errors) && result.errors.length === 1) {
      return Promise.reject(new Error(`${result.errors[0].detail}`));
    }
    await AsyncStorage.setItem("current_username", result.user.name);
    return Promise.resolve(result);
  }

  const { email, password } = data;
  if (!email || !password) {
    return Promise.reject(new Error("Do not leave empty fields"));
  }

  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  if (company === "oomovers") {
    try {
      const loginResponse = await fetch(`${customUrl}login`, {
        method: "POST",
        headers: getHeaders(undefined, API_OOMOVERS_KEY),
        body: JSON.stringify(data)
      });

      const loginResponseJson = await loginResponse.json();

      return testResult(loginResponseJson);
    } catch (err) {
      return Promise.reject(new Error(`An unexpected error has occurred`));
    }
  } else if (company === "referralagent") {
    try {
      const loginResponse = await fetch(
        `${customUrl}login_referral_agent_and_customer`,
        {
          method: "POST",
          headers: getHeaders(),
          body: JSON.stringify({
            account: "referralagent",
            ...data
          })
        }
      );

      const loginResponseJson = await loginResponse.json();

      return testResult(loginResponseJson);
    } catch (err) {
      return Promise.reject(new Error(`An unexpected error has occurred`));
    }
  } else if (company === "") {
    const customerUrl = API_CUSTOMER_CUSTOM_URL();
    try {
      const loginResponse = await fetch(
        `${customerUrl}login_referral_agent_and_customer`,
        {
          method: "POST",
          headers: getHeaders(),
          body: JSON.stringify({
            ...data,
            customer_login: true
          })
        }
      );

      const loginResponseJson = await loginResponse.json();
      console.log("hello loginResponseJson==>>", loginResponseJson);

      return testResult(loginResponseJson);
    } catch (err) {
      console.log(err);
      return Promise.reject(new Error(`An unexpected error has occurred`));
    }
  } else {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      const loginResponse = await fetch(`${customUrl}login`, {
        method: "POST",
        headers: getHeaders(undefined, other_company_key),
        body: JSON.stringify(data)
      });

      const loginResponseJson = await loginResponse.json();

      return testResult(loginResponseJson);
    } catch (err) {
      return Promise.reject(new Error(`An unexpected error has occurred`));
    }
  }
};

export const confirm = async ({ token, company, moveId }) => {
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  if (company === "oomovers") {
    try {
      const response = await fetch(`${customUrl}mover_confirm`, {
        method: "POST",
        headers: getHeaders(token, API_OOMOVERS_KEY),
        body: {
          id: moveId || "",
          mode: "Confirm Company"
        }
      });

      return response;
    } catch (err) {
      return Promise.reject(new Error(`An unexpected error has occurred`));
    }
  } else {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      const response = await fetch(`${customUrl}mover_confirm`, {
        method: "POST",
        headers: getHeaders(token, other_company_key),
        body: JSON.stringify({
          id: moveId,
          mode: "Confirm Company"
        })
      });

      return response;
    } catch (err) {
      return Promise.reject(new Error(`An unexpected error has occurred`));
    }
  }
};

// API for company validation
export const companyValidation = async company => {
  if (!company || company === "") {
    return Promise.reject(new Error("Company Name must not be blank"));
  }

  // here you should check in a url whether or not the company exists

  if (company === "oomovers") {
    AsyncStorage.removeItem("Company_Name");
    await AsyncStorage.setItem("Company_Name", "oomovers");
    return Promise.resolve(true);
  }

  const url = `${
    DOMAIN === "bookamove.com" ? "https" : "http"
  }://oomovers.${DOMAIN}/api/v1/get_api_keys?account_subdomain=${company}`;

  try {
    const companyResponse = await fetch(url, {
      method: "GET",
      headers: getHeaders("", API_OOMOVERS_KEY)
    });
    const txt_check = await fetch(url, {
      method: "GET",
      headers: getHeaders("", API_OOMOVERS_KEY)
    });
    txt_out = await txt_check.text();

    if (
      companyResponse.status === 200 &&
      companyResponse.ok &&
      txt_out != "Account not found"
    ) {
      AsyncStorage.removeItem("Company_Name");
      const credentials = await companyResponse.json();
      await AsyncStorage.setItem("Company_Name", credentials.name);
      await AsyncStorage.setItem("API_OTHER_COMPANY_KEY", credentials.api_key);
      return Promise.resolve(true);
    }
    return Promise.reject(new Error("Company not found"));
  } catch (err) {
    console.log(err);
    return Promise.reject(new Error("An unexpected error has occurred"));
  }
};

export const getSchedule = async () => ({
  status: "ok",
  data: [
    {
      image:
        "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc07c463ce0353687a38_Nathillard_Headshot-p-500.jpeg",
      name: "Truck 1",
      role: "VANCOUVER"
    },
    {
      image:
        "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
      name: "Truck 2",
      role: "VANCOUVER"
    },
    {
      image:
        "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
      name: "Truck 3",
      role: "VANCOUVER"
    },
    {
      image:
        "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
      name: "Truck 4",
      role: "VANCOUVER"
    },
    {
      image:
        "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc06198975053423b7f1_pro-headshots-photography-tips.jpg",
      name: "Truck 5",
      role: "VANCOUVER"
    },
    {
      image:
        "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
      name: "Truck 6",
      role: "VANCOUVERS MANAGER"
    },
    {
      image:
        "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
      name: "Truck 7",
      role: "VANCOUVER"
    },
    {
      image:
        "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc06198975053423b7f1_pro-headshots-photography-tips.jpg",
      name: "Truck 8",
      role: "VANCOUVER"
    }
  ]
});
export const getAllProfiles = async () => ({
  status: "ok",
  data: [
    {
      image:
        "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc07c463ce0353687a38_Nathillard_Headshot-p-500.jpeg",
      name: "Jack A",
      role: "OPERATION"
    },
    {
      image:
        "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
      name: "John A",
      role: "OWNER"
    },
    {
      image:
        "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
      name: "Stepan M",
      role: "OPERATIONS MANAGER"
    },
    {
      image:
        "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
      name: "Ivan A",
      role: "SALES"
    },
    {
      image:
        "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc06198975053423b7f1_pro-headshots-photography-tips.jpg",
      name: "Lance B",
      role: "SALES"
    },
    {
      image:
        "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
      name: "Test M",
      role: "OPERATIONS MANAGER"
    },
    {
      image:
        "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc076a54937f3353bc95_headshotphotos.ca-headshots-ottawa-actor-headshots-ottawa-headshot-photographer-in-ottawa-0225-p-500.jpeg",
      name: "Test A",
      role: "SALES"
    },
    {
      image:
        "https://uploads-ssl.webflow.com/5e617c4f85ebc2679c402c7a/5ea0cc06198975053423b7f1_pro-headshots-photography-tips.jpg",
      name: "Test B",
      role: "SALES"
    }
  ]
});

export const saveAvailableTime = async date_available => {
  const company = await AsyncStorage.getItem("company");
  const token = await AsyncStorage.getItem("access_token");

  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  if (company === "oomovers") {
    try {
      const response = await fetch(`${customUrl}update_availablility`, {
        method: "POST",
        headers: getHeaders(token, API_OOMOVERS_KEY),
        body: JSON.stringify(date_available)
      });

      const responseJson = await response.json();

      return responseJson;
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  if (company !== "oomovers") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      const response = await fetch(`${customUrl}update_availablility`, {
        method: "POST",
        headers: getHeaders(token, other_company_key),
        body: JSON.stringify(date_available)
      });
      const responseJson = await response.json();

      return responseJson;
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject(new Error("Error in save"));
};

export const getAvailableTime = async () => {
  const company = await AsyncStorage.getItem("company");
  const token = await AsyncStorage.getItem("access_token");

  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  if (company === "oomovers") {
    try {
      const response = await fetch(`${customUrl}get_availablilities`, {
        method: "GET",
        headers: getHeaders(token, API_OOMOVERS_KEY)
      });
      const responseJson = await response.json();

      return responseJson;
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  if (company !== "oomovers") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      const response = await fetch(`${customUrl}get_availablilities`, {
        method: "GET",
        headers: getHeaders(token, other_company_key)
      });
      const responseJson = await response.json();

      return responseJson;
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject(new Error("Error in get availability"));
};

export const deleteAvailableTime = async id => {
  const company = await AsyncStorage.getItem("company");
  const token = await AsyncStorage.getItem("access_token");

  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  if (company === "oomovers") {
    try {
      const response = await fetch(`${customUrl}delete_availablility/${id}`, {
        method: "DELETE",
        headers: getHeaders(token, API_OOMOVERS_KEY)
      });
      const responseJson = await response.json();

      return responseJson;
      // eslint-disable-next-line no-empty
    } catch (err) {}
  }

  if (company !== "oomovers") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      const response = await fetch(`${customUrl}delete_availablility/${id}`, {
        method: "DELETE",
        headers: getHeaders(token, other_company_key)
      });
      const responseJson = await response.json();

      return responseJson;
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject(new Error("Error in delete availability"));
};

// API for gets moves records for specific token or user
export const leadsMoves = async ({
  token,
  company,
  lead,
  estimator,
  quote,
  salesFlag
}) => {
  let urlFilters = "get_move_records?stage=leads";

  if (lead) {
    urlFilters = `${urlFilters}&search=${quote}`;
  }

  if (estimator) {
    urlFilters = `${urlFilters}&estimator=${estimator}`;
  }

  if (quote === true || quote === false) {
    urlFilters = `${urlFilters}&is_quotes=${quote}`;
  }

  if (salesFlag === true || salesFlag === false) {
    urlFilters = `${urlFilters}&flagged=${salesFlag}`;
  }

  if (company === "oomovers") {
    const customUrl = API_OOMOVERS_CUSTOM_URL(company);

    return fetch(`${customUrl}${urlFilters}&page=1`, {
      method: "GET",
      headers: getHeaders(token, API_OOMOVERS_KEY)
    }).then(response => response.json());
  }

  if (company !== "oomovers") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      const customUrl = API_OOMOVERS_CUSTOM_URL(company);
      return fetch(`${customUrl}${urlFilters}&page=1`, {
        method: "GET",
        headers: getHeaders(token, other_company_key)
      }).then(response => response.json());
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject(new Error("Invalid company"));
};

// API for gets moves records for specific token or user
export const leadsMovesForScroll = async (token, company, pageNumber) => {
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  const url = `${customUrl}get_move_records?stage=leads&page=${pageNumber}`;
  // console.log(url);

  if (company === "oomovers") {
    return fetch(url, {
      method: "GET",
      headers: getHeaders(token, API_OOMOVERS_KEY)
    }).then(response => response.json());
  }

  if (company !== "oomovers") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      return fetch(url, {
        method: "GET",
        headers: getHeaders(token, other_company_key)
      }).then(response => response.json());
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject(new Error("Invalid company"));
};

// API for gets pasts moves records for specific token or user
export const bookedMoves = async ({
  token,
  company,
  booked,
  crewMember,
  unconfirmedBy,
  truck,
  cancelledMoves,
  operationsFlag
}) => {
  let urlFilters = "get_move_records?stage=booked";

  if (booked) {
    urlFilters = `${urlFilters}&search=${booked}`;
  }

  if (crewMember) {
    urlFilters = `${urlFilters}&staff_member=${crewMember}`;
  }

  if (unconfirmedBy) {
    if (unconfirmedBy === "customer") {
      urlFilters = `${urlFilters}&customer=true`;
    } else if (unconfirmedBy === "crew") {
      urlFilters = `${urlFilters}&crew=true`;
    } else if (unconfirmedBy === "company") {
      urlFilters = `${urlFilters}&company_checked=true`;
    } else {
      urlFilters = `${urlFilters}&page_type=unconfirmed`;
    }
  }

  if (truck) {
    urlFilters = `${urlFilters}&truck=${truck}`;
  }

  if (cancelledMoves) {
    urlFilters = `${urlFilters}&page_type=canceled`;
  }

  if (operationsFlag) {
    urlFilters = `${urlFilters}&flagged=${operationsFlag}`;
  }

  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  console.log("RIZWAN :: getHeaders ", getHeaders(token, API_OOMOVERS_KEY));
  if (company === "oomovers") {
    return fetch(`${customUrl}${urlFilters}&page=1`, {
      method: "GET",
      headers: getHeaders(token, API_OOMOVERS_KEY)
    }).then(response => response.json());
  }

  if (company !== "oomovers") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      return fetch(`${customUrl}${urlFilters}&page=1`, {
        method: "GET",
        headers: getHeaders(token, other_company_key)
      }).then(response => response.json());
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject(new Error("Invalid company"));
};

export const bookedMovesForScroll = async (token, company, pageNumber) => {
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  const url = `${customUrl}get_move_records?stage=booked&page=${pageNumber}`;
  // console.log(url);

  if (company === "oomovers") {
    return fetch(url, {
      method: "GET",
      headers: getHeaders(token, API_OOMOVERS_KEY)
    }).then(response => response.json());
  }

  if (company !== "oomovers") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      return fetch(url, {
        method: "GET",
        headers: getHeaders(token, other_company_key)
      }).then(response => response.json());
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject(new Error("Invalid company"));
};

////// Upload Images Of Room
export const RoomImages = async formdata => {
  const token = await AsyncStorage.getItem("access_token");
  const company = await AsyncStorage.getItem("company");
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  var requestOptions = {
    method: "POST",
    body: formdata,
    redirect: "follow"
  };
  if (company === "oomovers") {
    requestOptions["headers"] = getHeaders(token, API_OOMOVERS_KEY);
    return await fetch(
      `${customUrl}upload_room_images`,
      requestOptions
    ).then(response => response.json());
  }

  if (company !== "oomovers") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );
    requestOptions["headers"] = getHeaders(token, other_company_key);
    requestOptions["headers"]["Content-Type"] = "multipart/form-data";
    try {
      return await fetch(
        `${customUrl}upload_room_images`,
        requestOptions
      ).then(response => response.json());
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject(new Error("Invalid company"));
};

// API for gets pasts moves records for specific token or user
export const completeMoves = async ({
  token,
  company,
  complete,
  review,
  unpaid,
  accoutingFlag,
  supportFlag
}) => {
  let urlFilters = "get_move_records?stage=complete";

  if (complete) {
    urlFilters = `${urlFilters}&search=${complete}`;
  }

  if (review) {
    urlFilters = `${urlFilters}&review_status=review`;
    if (review === "Negative") {
      urlFilters = `${urlFilters}&review_status=Negative`;
    } else if (review === "Positive") {
      urlFilters = `${urlFilters}&review_status=Positive`;
    } else if (review === "Pending") {
      urlFilters = `${urlFilters}&review_status=Pending`;
    } else if (review === "Resolved") {
      urlFilters = `${urlFilters}&review_status=Resolved`;
    } else if (review === "Complaint") {
      urlFilters = `${urlFilters}&review_status=Complaint`;
    }
  }

  if (unpaid) {
    urlFilters = `${urlFilters}&page_type="unpaid`;
  }

  if (accoutingFlag) {
    urlFilters = `${urlFilters}&accouting_flag=true`;
  }

  if (supportFlag) {
    urlFilters = `${urlFilters}&support_flag=true`;
  }

  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  if (company === "oomovers") {
    return fetch(`${customUrl}${urlFilters}&page=1`, {
      method: "GET",
      headers: getHeaders(token, API_OOMOVERS_KEY)
    }).then(response => response.json());
  }

  if (company !== "oomovers") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      return fetch(`${customUrl}${urlFilters}&page=1`, {
        method: "GET",
        headers: getHeaders(token, other_company_key)
      }).then(response => response.json());
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject(new Error("Invalid company"));
};

export const completeMovesForScroll = async (token, company, pageNumber) => {
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  const url = `${customUrl}get_move_records?stage=complete&page=${pageNumber}`;

  if (company === "oomovers") {
    return fetch(url, {
      method: "GET",
      headers: getHeaders(token, API_OOMOVERS_KEY)
    }).then(response => response.json());
  }

  if (company !== "oomovers") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      return fetch(url, {
        method: "GET",
        headers: getHeaders(token, other_company_key)
      }).then(response => response.json());
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject(new Error("Invalid company"));
};

// API for gets statement records for specific token or user
export const getStatement = async (
  token,
  company,
  userId,
  startDate,
  endDate
) => {
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  if (company === "oomovers") {
    return fetch(
      `${customUrl}get_statements/?report_calendar_start=${startDate}&report_calendar_end=${endDate}&user_id=${userId}`,
      {
        method: "GET",
        headers: getHeaders(token, API_OOMOVERS_KEY)
      }
    ).then(response => response.json());
  }

  if (company !== "oomovers") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      return fetch(
        `${customUrl}fill_table_statements_report.json/?report_calendar_start=${startDate}&report_calendar_end=${endDate}&userId=${userId}`,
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

  return Promise.reject(new Error("Invalid company"));
};

// API for gets moves records for specific token and move
export const movedetails = async (token, company, id) => {
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  if (company === "oomovers") {
    return fetch(`${customUrl}get_move_details/${id}?env=test`, {
      method: "GET",
      headers: getHeaders(token, API_OOMOVERS_KEY)
    }).then(response => response.json());
  }

  if (company !== "oomovers") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      return fetch(`${customUrl}get_move_details/${id}?env=test`, {
        method: "GET",
        headers: getHeaders(token, other_company_key)
      }).then(response => response.json());
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject(new Error("Invalid company"));
};

// API for driver to save CONFIRM STATUS in database
export const setConfirmAPI = async (token, company, id) => {
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  if (company === "oomovers") {
    return fetch(`${customUrl}set_confirm_move/${id}`, {
      method: "GET",
      headers: getHeaders(token, API_OOMOVERS_KEY)
    }).then(response => response.json());
  }

  if (company !== "oomovers") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      return fetch(`${customUrl}set_confirm_move/${id}`, {
        method: "GET",
        headers: getHeaders(token, other_company_key)
      }).then(response => response.json());
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject(new Error("Invalid company"));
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
  const params_func = params.join("&");
  // If start time received
  const formData = new FormData();
  fieldsToUpdate.forEach(obj => {
    formData.append(obj.fieldId, obj.value);
  });
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  // console.log(fieldsToUpdate);
  if (company === "oomovers") {
    return fetch(`${customUrl}update_move_details/${moveId}?${params_func}`, {
      method: "PUT",
      body: formData,
      headers: getHeadersForm(token, API_OOMOVERS_KEY)
    }).then(response => response.json());
  }

  if (company !== "oomovers") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      const response = await fetch(
        `${customUrl}update_move_details/${moveId}?${params_func}`,
        {
          method: "PUT",
          body: formData,
          headers: getHeadersForm(token, other_company_key)
        }
      );

      return response.json();
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject(new Date("Invalid company"));
};

// API to save complete stage
export const setCompleteStageAPI = async (token, company, id) => {
  const formData = new FormData();
  formData.append("stage_name", "Complete");
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);

  if (company === "oomovers") {
    return fetch(`${customUrl}update_move_stage/${id}`, {
      method: "POST",
      body: formData,
      headers: getHeadersForm(token, API_OOMOVERS_KEY)
    }).then(response => response.json());
  }

  if (company !== "oomovers") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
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

  return Promise.reject(new Error("Invalid company"));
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
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);

  if (company === "oomovers") {
    return fetch(`${customUrl}update_move_stage/${moveId}`, {
      method: "POST",
      body: formData,
      headers: getHeadersForm(token, API_OOMOVERS_KEY)
    }).then(response => response.json());
  }

  if (company !== "oomovers") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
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

  return Promise.reject(new Error("Invalid company"));
};

export const getCitySuggestion = city =>
  cities.filter(
    cityLocal =>
      cityLocal.extra_data.city.toLowerCase().search(city.toLowerCase()) >= 0
  );

export const subsource = async (
  val,
  token // , company_key
) => {
  const company = await AsyncStorage.getItem("company");
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);

  return fetch(`${customUrl}get_subsource_by_source?source=${val}`, {
    method: "GET",
    headers: getHeaders(token, API_OOMOVERS_KEY)
  }).then(response => response.json());
};

export const WhatRooms = async (token, company_key, id) => {
  const company = await AsyncStorage.getItem("company");
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  let apiKey = API_OOMOVERS_KEY;

  if (company !== "oomovers") {
    apiKey = await AsyncStorage.getItem("API_OTHER_COMPANY_KEY");
  }
  return fetch(`${customUrl}${id}/get_move_record_rooms`, {
    method: "GET",
    headers: getHeaders(token, apiKey)
  }).then(response => response.json());
};
export const specialCargoDetails = async token => {
  const company = await AsyncStorage.getItem("company");
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  let apiKey = API_OOMOVERS_KEY;

  if (company !== "oomovers") {
    apiKey = await AsyncStorage.getItem("API_OTHER_COMPANY_KEY");
  }

  return fetch(`${customUrl}special_cargos`, {
    method: "GET",
    headers: getHeaders(token, apiKey)
  }).then(response => response.json());
};

export const RoomDetails = async token => {
  const company = await AsyncStorage.getItem("company");
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  let apiKey = API_OOMOVERS_KEY;

  if (company !== "oomovers") {
    apiKey = await AsyncStorage.getItem("API_OTHER_COMPANY_KEY");
  }
  return fetch(`${customUrl}get_all_rooms`, {
    method: "GET",
    headers: getHeaders(token, apiKey)
  }).then(response => response.json());
};

export const getChatroomMessages = async (token, chatroomId) => {
  const company = await AsyncStorage.getItem("company");
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  const companyKey = await getApiKey(company);

  return fetch(`${customUrl}messages?id=${chatroomId}`, {
    method: "GET",
    headers: getHeaders(token, companyKey)
  }).then(response => response.json());
};

////// Upload Images Of chat
export const ChatImages = async formdata => {
  const token = await AsyncStorage.getItem("access_token");
  const company = await AsyncStorage.getItem("company");
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  let apikey = API_OOMOVERS_KEY;
  if (company !== "oomovers")
    apikey = await AsyncStorage.getItem("API_OTHER_COMPANY_KEY");

  var requestOptions = {
    method: "POST",
    body: formdata,
    redirect: "follow"
  };
  requestOptions["headers"] = getHeadersForm(token, apikey);
  return await fetch(`${customUrl}messages`, requestOptions).then(response =>
    response.json()
  );
};

export const createChatroomMessages = async (token, data) => {
  const company = await AsyncStorage.getItem("company");
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  const companyKey = await getApiKey(company);

  return axios({
    method: "post",
    url: `${customUrl}messages`,
    data: {
      chatroom_id: data.chatroom_id,
      chatroom_name: "crew",
      body: data.body
    },
    headers: getHeaders(token, companyKey)
  });
};

export const pianoSurchargeAmount = async token => {
  const company = await AsyncStorage.getItem("company");
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  let apiKey = API_OOMOVERS_KEY;

  if (company !== "oomovers") {
    apiKey = await AsyncStorage.getItem("API_OTHER_COMPANY_KEY");
  }

  return fetch(`${customUrl}piano_surcharge/piano_surcharge_amount`, {
    method: "GET",
    headers: getHeaders(token, apiKey)
  }).then(response => response.json());
};

export const pianoSurchargeDescription = async token => {
  const company = await AsyncStorage.getItem("company");
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  let apiKey = API_OOMOVERS_KEY;

  if (company !== "oomovers") {
    apiKey = await AsyncStorage.getItem("API_OTHER_COMPANY_KEY");
  }

  return fetch(`${customUrl}piano_surcharge/piano_surcharge_description`, {
    method: "GET",
    headers: getHeaders(token, apiKey)
  }).then(response => response.json());
};

const getApiKey = async company => {
  var company_key = API_OOMOVERS_KEY;
  if (company !== "oomovers") {
    company_key = await AsyncStorage.getItem("API_OTHER_COMPANY_KEY");
  }
  return company_key;
};

export const getNotifications = async token => {
  const company = await AsyncStorage.getItem("company");
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  const companyKey = await getApiKey(company);

  return fetch(`${customUrl}notifications`, {
    method: "GET",
    headers: getHeaders(token, companyKey)
  }).then(response => response.json());
};

export const deleteNotification = async (token, id) => {
  const company = await AsyncStorage.getItem("company");
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  const companyKey = await getApiKey(company);

  return fetch(`${customUrl}notifications/${id}`, {
    method: "DELETE",
    headers: getHeaders(token, companyKey)
  }).then(response => response.json());
};

// get book details when booked notification recevied & user tap on them
export const getMoveDetail = async moveId => {
  const token = await AsyncStorage.getItem("access_token");
  const other_company_key = await AsyncStorage.getItem("API_OTHER_COMPANY_KEY");
  const company = await AsyncStorage.getItem("company");
  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  return fetch(`${customUrl}/get_move?id=${moveId}`, {
    method: "GET",
    headers: getHeaders(token, other_company_key)
  }).then(response => response.json());
};

export const deleteRoomImages = async id => {
  const company = await AsyncStorage.getItem("company");
  const token = await AsyncStorage.getItem("access_token");

  const customUrl = API_OOMOVERS_CUSTOM_URL(company);
  if (company === "oomovers") {
    try {
      const response = await fetch(`${customUrl}delete_room_image/${id}`, {
        method: "DELETE",
        headers: getHeaders(token, API_OOMOVERS_KEY)
      });
      const responseJson = await response.json();

      return responseJson;
      // eslint-disable-next-line no-empty
    } catch (err) {}
  }

  if (company !== "oomovers") {
    const other_company_key = await AsyncStorage.getItem(
      "API_OTHER_COMPANY_KEY"
    );

    try {
      const response = await fetch(`${customUrl}delete_room_image/${id}`, {
        method: "DELETE",
        headers: getHeaders(token, other_company_key)
      });
      const responseJson = await response.json();

      return responseJson;
    } catch (err) {
      // return invalid company if fails
      // console.log(err);
    }
  }

  return Promise.reject(new Error("Error in delete images"));
};
