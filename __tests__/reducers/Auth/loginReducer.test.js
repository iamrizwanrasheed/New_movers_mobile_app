/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import loginReducer from "../../../src/reducers/loginReducer";

describe("login_reducer", () => {
  test("getData", () => {
    const action = { type: "FETCHING_DATA_LOGIN", item: "LOGIN" };
    expect(loginReducer(undefined, action)).toMatchSnapshot();
  });
  test("getDataSuccess", () => {
    const action = { type: "FETCHING_DATA_SUCCESS_LOGIN", item: "LOGIN" };
    expect(loginReducer(undefined, action)).toMatchSnapshot();
  });
  test("getDataError", () => {
    const action = {
      type: "FETCHING_DATA_ERROR",
      item: "LOGIN",
      errorLogin: "Invalid crendentials"
    };
    expect(loginReducer(undefined, action)).toMatchSnapshot();
  });
  test("getDataFailure", () => {
    const action = { type: "FETCHING_DATA_FAILURE_LOGIN", item: "LOGIN" };
    expect(loginReducer(undefined, action)).toMatchSnapshot();
  });
});
