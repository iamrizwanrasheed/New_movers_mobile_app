/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
//import React from "react";
//import toJson from "enzyme-to-json";
//import Packing from "../../../src/components/Money/Packing";
//import { shallow } from "enzyme";

describe("<Packing />", () => {
  let money;
  beforeAll(() => {
    money = {
      packing_supplies: {
        total_packing: true,
        packing_details: false
      }
    };
  });
  describe("Snapshot", () => {
    test("render the component", () => {
     // const wrapper = shallow(<Packing money={money} />);
     // expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
