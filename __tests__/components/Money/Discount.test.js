/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import React from "react";
import toJson from "enzyme-to-json";
import Discount from "../../../src/components/Money/Discount";
import { shallow } from "enzyme";

describe("<Discount />", () => {
  let data;
  beforeAll(() => {
    data = {
      amount: "0",
      notes: "test",
      discount: "0",
      discount_type: "percent",
      permissions: ['can_edit_my_moves'],
      isComplete: false
    };
  });
  describe("Snapshot", () => {
    test("render the component", () => {
      const wrapper = shallow(<Discount amount={data.amount} 
                                        notes={data.notes} 
                                        discount={data.discount} 
                                        discount_type={data.discount_type} 
                                        isComplete={data.isComplete}
                                        permissions={data.permissions}/>);
      expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});