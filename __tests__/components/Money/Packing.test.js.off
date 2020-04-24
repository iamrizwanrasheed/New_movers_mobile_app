/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import React from "react";
import toJson from "enzyme-to-json";
import { shallow } from "enzyme";
import Packing from "../../../src/components/Money/Packing";

describe("<Packing />", () => {
  let data;
  beforeAll(() => {
    data = {
      isComplete: true,
      permissions: ["can_edit_my_moves"],
      money: {
        packing_supplies: {
          total_packing: true,
          packing_details: false
        }
      }
    };
  });
  describe("Snapshot", () => {
    test("render the component", () => {
      const wrapper = shallow(
        <Packing
          money={data.money}
          isComplete={data.isComplete}
          permissions={data.permissions}
        />
      );
      expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
