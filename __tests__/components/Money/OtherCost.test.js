/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
//import React from "react";
//import toJson from "enzyme-to-json";
//import OtherCost from "../../../src/components/Money/OtherCost";
//import { shallow } from "enzyme";

describe("<OtherCost />", () => {
  let money;
  beforeAll(() => {
    money = {
      other_cost: {
        pst: true,
        gst: false,
        other_cost: "0"
      }
    };
  });
  describe("Snapshot", () => {
    test("render the component", () => {
      //const wrapper = shallow(<OtherCost money={money} />);
      //expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
