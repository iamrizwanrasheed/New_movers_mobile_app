/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
//import React from "react";
//import toJson from "enzyme-to-json";
//import Payment from "../../../src/components/Money/Payment";
//import { shallow } from "enzyme";

describe("<Payment />", () => {
  let data;
  beforeAll(() => {
    data = {
      money: {
        packing_supplies: {
          total_packing: true,
          packing_details: false
        }
      },
      move: {
          balance_due: "0"
      }  
    };
  });
  describe("Snapshot", () => {
    test("render the component", () => {
      //const wrapper = shallow(<Payment money={data.money} move={data.move} />);
      //expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
