/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import React from "react";
import toJson from "enzyme-to-json";
import Discount from "../../../src/components/Money/Discount";
import { shallow } from "enzyme";

describe("<Discount />", () => {
  let money;
  beforeAll(() => {
    money = {
      discount: {
        amount: "0",
        notes: "test",
        discount: "0",
        discount_type: "percent"
      }
    };
  });
  describe("Snapshot", () => {
    test("render the component", () => {
      const wrapper = shallow(<Discount money={money} />);
      expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
