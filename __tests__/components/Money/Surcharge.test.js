/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
//import React from "react";
//import toJson from "enzyme-to-json";
//import Surcharge from "../../../src/components/Money/Surcharge";
//import { shallow } from "enzyme";

describe("<Surcharge />", () => {
  let money;
  beforeAll(() => {
    money = {
      surcharge: {
        total_packing: true,
        packing_details: false
      }
    };
  });
  describe("Snapshot", () => {
    test("render the component", () => {
      //const wrapper = shallow(
      //  <Surcharge money={money} />
      //);
      //expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
