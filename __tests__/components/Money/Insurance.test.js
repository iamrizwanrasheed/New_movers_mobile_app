/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import React from "react";
import toJson from "enzyme-to-json";
import Insurance from "../../../src/components/Money/Insurance";
import { shallow } from "enzyme";

describe("<Insurance />", () => {
  let money;
  beforeAll(() => {
    money = {
      insurance: {
        notes: "test",
        discount: "0"
      }
    };
  });
  describe("Snapshot", () => {
    test("render the component", () => {
      //const wrapper = shallow(<Insurance money={money} />);
      //expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
