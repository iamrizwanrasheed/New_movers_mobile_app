/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */
import React from "react";
import toJson from "enzyme-to-json";
import { shallow } from "enzyme";
import MoveCost from "../../../src/components/Money/MoveCost";

describe("<MoveCost />", () => {
  let data;
  beforeAll(() => {
    data = {
      isComplete: true,
      permissions: ["can_edit_my_moves"],
      money: {
        move_cost: {
          move_cost: "0"
        }
      },
      when: {
        details: {
          estimation_time: "10:00"
        }
      }
    };
  });
  describe("Snapshot", () => {
    test("render the component", () => {
      const wrapper = shallow(
        <MoveCost
          isComplete={data.isComplete}
          money={data.money}
          permissions={data.permissions}
          when={data.when}
        />
      );
      expect(toJson(wrapper)).toMatchSnapshot();
    });
  });
});
