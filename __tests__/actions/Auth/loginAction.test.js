/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */

import configureStore from "redux-mock-store";

// Actions to be tested
import * as loginAction from "../../../src/actions/Auth/loginAction";

const mockStore = configureStore();
const store = mockStore();

describe("login_action", () => {
  beforeEach(() => {
    // Runs before each test in the suite
    store.clearActions();
  });

  test("getData", () => {
    store.dispatch(loginAction.getData("LOGIN"));
    expect(store.getActions()).toMatchSnapshot();
  });

  test("getDataSuccess", () => {
    store.dispatch(loginAction.getDataSuccess("LOGIN", "ok"));
    expect(store.getActions()).toMatchSnapshot();
  });

  test("getDataError", () => {
    store.dispatch(loginAction.getDataError("LOGIN", "Invalid credentials"));
    expect(store.getActions()).toMatchSnapshot();
  });

  test("getDataFailure", () => {
    store.dispatch(loginAction.getDataFailure("LOGIN"));
    expect(store.getActions()).toMatchSnapshot();
  });
});
