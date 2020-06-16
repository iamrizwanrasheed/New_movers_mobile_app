// export const API_OOMOVERS_URL = "https://oomovers.bookamove.com/api/v1/";

// for test
export const API_OOMOVERS_URL = "http://oomovers.mymoveonline.com/api/v1/";
// export const API_URL = 'http://oomovers.local.loc:3000/api/v1/';
export const API_OOMOVERS_KEY = "ib9_zpmr_u5lDX8OjFrRXQ";
export const GOOGLE_API_KEY = "1";
// export const GOOGLE_API_KEY = "AIzaSyB2STFsiyi_O4YDnf8O27Bf7aBA-epUB_Q";

export const API_OTHER_COMPANY_KEY = "ct0pT9HGbM2SFTnUoSMKwA";

export const API_OOMOVERS_CUSTOM_URL = customUrlOomovers => {
  if (API_OOMOVERS_URL === 'http://oomovers.mymoveonline.com/api/v1/') {
    return `http://${customUrlOomovers}.mymoveonline.com/api/v1/`;
  }
  return `https://${customUrlOomovers}.bookamove.com/api/v1/`;
};
export const API_GLOBAL_OOMOVERS_CUSTOM_URL = customUrlOomovers => {
  if (API_OOMOVERS_URL === 'http://oomovers.mymoveonline.com/api/v1/') {
    return `http://${customUrlOomovers}.mymoveonline.com/api/v1/`;
  }
  return `https://${customUrlOomovers}.bookamove.com/api/v1/`;
};