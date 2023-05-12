// production
// export const DOMAIN = "bookamove.com";

// dev
export const DOMAIN = "mymoveonline.com";

// export const API_URL = 'http://oomovers.local.loc:3000/api/v1/';
export const API_OOMOVERS_KEY = "ib9_zpmr_u5lDX8OjFrRXQ";
export const GOOGLE_API_KEY = "1";
// export const GOOGLE_API_KEY = "AIzaSyB2STFsiyi_O4YDnf8O27Bf7aBA-epUB_Q";

export const API_OTHER_COMPANY_KEY = "ct0pT9HGbM2SFTnUoSMKwA";

export const API_OOMOVERS_CUSTOM_URL = customUrlOomovers =>
  `${
    DOMAIN === "bookamove.com" ? "https" : "http"
  }://${customUrlOomovers}.${DOMAIN}/api/v1/`;
export const API_CUSTOMER_CUSTOM_URL =() =>{
return`${
    DOMAIN === "bookamove.com" ? "https" : "http"
  }://${DOMAIN}/api/v1/`;
}
export const API_GLOBAL_OOMOVERS_CUSTOM_URL = customUrlOomovers =>
  `${
    DOMAIN === "bookamove.com" ? "https" : "http"
  }://${customUrlOomovers}.${DOMAIN}/api/v1/`;

export const CREATE_ACCOUNT_KEY =
  "https://bookamove.com/join-us/moving-company";
