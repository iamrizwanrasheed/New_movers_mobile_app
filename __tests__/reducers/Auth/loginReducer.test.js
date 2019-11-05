/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
//import loginReducer from "../../../src/reducers/loginReducer";

describe("login_reducer", () => {
  test("getData", () => {
    //  const action = { type: "FETCHING_DATA", item: "LOGIN" };
    //  expect(loginReducer(undefined, action)).toMatchSnapshot();
  });
  test("getDataSuccess", () => {
    //  const action = { type: "FETCHING_DATA_SUCCESS", item: "LOGIN" };
    //  expect(loginReducer(undefined, action)).toMatchSnapshot();
  });
  test("getDataError", () => {
    //  const action = {
    //    type: "FETCHING_DATA_ERROR",
    //    item: "LOGIN",
    //    error: "Invalid crendentials"
    //  };
    //  expect(loginReducer(undefined, action)).toMatchSnapshot();
  });
  test("getDataFailure", () => {
    //  const action = { type: "FETCHING_DATA_FAILURE", item: "LOGIN" };
    //  expect(loginReducer(undefined, action)).toMatchSnapshot();
  });
});
