/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
//import React from "react";
//import toJson from "enzyme-to-json";
//import MoveCost from "../../../src/components/Money/MoveCost";
//import { shallow } from "enzyme";

describe("<MoveCost />", () => {
  let money;
  beforeAll(() => {
    money = {
      move_cost: {
        move_cost: "0"
      }
    };
  });
  describe("Snapshot", () => {
    test("render the component", () => {
      //const wrapper = shallow(<MoveCost money={money} />);
      //expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
