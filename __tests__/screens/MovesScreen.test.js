/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import React from "react";
import toJson from "enzyme-to-json";
import MovesContainer from "../../src/containers/Moves/MovesContainer";
import { shallow } from "enzyme";
import configureStore from "redux-mock-store";

describe("<MovesScreen />", () => {
  let navigation, store;
  const reducersCombined = { moves: { data: [], isFetching: false } };
  const mockStore = configureStore();
  describe("Snapshot", () => {
    navigation = { navigate: jest.fn() }
    store = mockStore(reducersCombined);
    test("render the component", () => {
      const wrapper = shallow(<MovesContainer store={store} navigation={navigation} />);
      expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
