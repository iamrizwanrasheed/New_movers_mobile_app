/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import React from "react";
import toJson from "enzyme-to-json";
import { shallow } from "enzyme";
import OtherCost from "../../../src/components/Money/OtherCost";

describe("<OtherCost />", () => {
  let data;
  beforeAll(() => {
    data = {
      isComplete: true,
      permissions: ["can_edit_my_moves"],
      money: {
        other_cost: {
          pst: true,
          gst: false,
          other_cost: "0"
        }
      }
    };
  });
  describe("Snapshot", () => {
    test("render the component", () => {
      const wrapper = shallow(
        <OtherCost
          isComplete={data.isComplete}
          money={data.money}
          permissions={data.permissions}
        />
      );
      expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
