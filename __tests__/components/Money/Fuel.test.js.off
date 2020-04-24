/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import React from "react";
import toJson from "enzyme-to-json";
import { shallow } from "enzyme";
import Fuel from "../../../src/components/Money/Fuel";

describe("<Fuel />", () => {
  let data;
  beforeAll(() => {
    data = {
      isComplete: false,
      permissions: ["can_edit_my_moves"],
      money: {
        fuel: {
          fuel_type: "0",
          fuel_cost: "test",
          amount: "0"
        }
      }
    };
  });

  describe("Snapshot", () => {
    test("render the component", () => {
      const wrapper = shallow(
        <Fuel
          isComplete={data.isComplete}
          money={data.money}
          permissions={data.permissions}
        />
      );
      expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
