/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import React from "react";
import toJson from "enzyme-to-json";
import { shallow } from "enzyme";
import Surcharge from "../../../src/components/Money/Surcharge";

describe("<Surcharge />", () => {
  let data;
  beforeAll(() => {
    data = {
      isComplete: true,
      permissions: ["can_edit_my_moves"],
      money: {
        surcharge: {
          total_packing: true,
          packing_details: {}
        }
      }
    };
  });
  describe("Snapshot", () => {
    test("render the component", () => {
      const wrapper = shallow(
        <Surcharge
          money={data.money}
          isComplete={data.isComplete}
          permissions={data.permissions}
        />
      );
      expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
