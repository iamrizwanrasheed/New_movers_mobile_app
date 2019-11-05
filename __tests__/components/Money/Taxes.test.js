/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
//import React from "react";
//import toJson from "enzyme-to-json";
//import Taxes from "../../../src/components/Money/Taxes";
//import { shallow } from "enzyme";

describe("<Taxes />", () => {
  //let money;
  //beforeAll(() => {
  //  money = {
  //    taxes: {}
  //  };
  //});
  describe("Snapshot", () => {
    test("render the component", () => {
      //const wrapper = shallow(<Taxes money={money} />);
      //expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
