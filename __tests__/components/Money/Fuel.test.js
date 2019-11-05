/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
//import React from "react";
//import toJson from "enzyme-to-json";
//import Fuel from "../../../src/components/Money/Fuel";
//import { shallow } from "enzyme";

describe("<Fuel />", () => {
  let money;
  beforeAll(() => {
    money = {
      fuel: {
        fuel_type: "0",
        fuel_cost: "test",
        amount: "0"
      }
    };
  });
  describe("Snapshot", () => {
    test("render the component", () => {
      //const wrapper = shallow(<Fuel money={money} />);
      //expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
