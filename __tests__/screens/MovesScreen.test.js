/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import React from "react";
import toJson from "enzyme-to-json";
import MovesScreen from "../../src/screens/Moves/MovesScreen";
import { shallow } from "enzyme";

describe("<MovesScreen />", () => {
  describe("Snapshot", () => {
    test("render the component", () => {
    //   const wrapper = shallow(<MovesScreen />);
    //   expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
