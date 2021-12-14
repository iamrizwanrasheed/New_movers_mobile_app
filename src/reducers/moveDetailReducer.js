import {
  SET_CONFIRM_DATA_SUCCESS,
  SET_COST_HOURLY_MINIMUM_TIME_DATA_SUCCESS,
  SET_ESTIMATED_WORK_TIME_DATA_SUCCESS,
  SET_COST_HOURLY_START_DATA_SUCCESS,
  SET_COST_HOURLY_STOP_DATA_SUCCESS,
  SET_COST_HOURLY_BREAK_DATA_SUCCESS,
  SET_COST_HOURLY_TRAVEL_DATA_SUCCESS,
  SET_COMPLETE_STAGE_DATA_SUCCESS,
  SET_SEND_INVOICE_DATA_SUCCESS,
  GET_PAYMENT_STATE_DATA_SUCCESS,
  SET_PACKING_AMOUNT_DATA_SUCCESS,
  SET_OTHER_COST_AMOUNT_DATA_SUCCESS,
  SET_SURCHARGE_AMOUNT_DATA_SUCCESS,
  SET_PIANO_SURCHARGE_DATA_SUCCESS,
  SET_TIP_AMOUNT_DATA_SUCCESS,
  SET_SETTLEMENT_AMOUNT_DATA_SUCCESS,
  SET_COSTS_SELECTED_SUCCESS,
  SET_PAYMENT_TYPE_DATA_SUCCESS,
  SET_PAYMENT_AMOUNT_DATA_SUCCESS,
  FETCHING_DATA,
  FETCHING_DATA_SUCCESS,
  FETCHING_DATA_FAILURE,
  FETCHING_DATA_ERROR,
  UPDATING_DATA,
  UPDATING_DATA_FAILURE,
  UPDATING_DATA_ERROR,
  SET_MOVE_COST_TYPE_SUCCESS,
  SET_MOVE_HOURLY_RATE_SUCCESS,
  SET_MOVE_CARGO_WEIGHT_RATE_SUCCESS,
  SET_DISCOUNT_TYPE1_SUCCESS,
  SET_DISCOUNT_AMOUNT1_SUCCESS,
  SET_DISCOUNT_NOTES1_SUCCESS,
  SET_DISCOUNT_TYPE2_SUCCESS,
  SET_DISCOUNT_AMOUNT2_SUCCESS,
  SET_DISCOUNT_NOTES2_SUCCESS,
  SET_DISCOUNT_TYPE3_SUCCESS,
  SET_DISCOUNT_AMOUNT3_SUCCESS,
  SET_DISCOUNT_NOTES3_SUCCESS,
  SET_FUEL_KILOMETERS_SUCCESS,
  SET_FUEL_TYPE_SUCCESS,
  SET_FUEL_AMOUNT_SUCCESS,
  SET_INSURANCE_TYPE_SUCCESS,
  SET_INSURANCE_AMOUNT_SUCCESS,
  SET_INSURANCE_VALUATION_SUCCESS,
  SET_FERRY_AMOUNT_SUCCESS,
  SET_DEPOSIT_AMOUNT_SUCCESS,
  SET_GST_TAX_CHECKED_SUCCESS,
  SET_PST_TAX_CHECKED_SUCCESS,
  SET_STAIR_CHARGE_AMOUNT_SUCCESS,
  SET_STAIR_CHARGE_TYPE_SUCCESS,
  SET_STAIR_CHARGE_STAIRS_SUCCESS,
  UPDATE_CHARGE_SUCCESS,
  CONFIRM
} from "../constants/ActionType";

const initialState = {
  data: {},
  isFetching: false,
  updating: false,
  error: false,
  confirmResult: null,
  costHourlyStartResult: null,
  costHourlyStopResult: null,
  costHourlyTotalResult: null,
  costHourlyBreakResult: null,
  payment: null
};

export default function moveDetailsReducer(state = initialState, action) {
  let data;
  if (action.item === "MOVEDETAIL") {
    switch (action.type) {
      case CONFIRM:
        return {
          ...state,
          data: {
            ...state.data,
            unconfirmed: "driver"
          },
          isFetching: false
        };
      case FETCHING_DATA:
        return {
          ...state,
          data: {},
          isFetching: true
        };
      case FETCHING_DATA_SUCCESS:
        return {
          ...state,
          data: action.data,
          isFetching: false,
          error: null
        };
      case FETCHING_DATA_ERROR:
        return {
          ...state,
          error: action.error,
          isFetching: false
        };
      case FETCHING_DATA_FAILURE:
        return {
          ...state,
          error: "Server Error",
          isFetching: false
        };
      case UPDATING_DATA:
        return {
          ...state,
          updating: true
        };

      case UPDATING_DATA_FAILURE:
        return {
          ...state,
          error: "Server Error",
          updating: false
        };

      case UPDATING_DATA_ERROR:
        return {
          ...state,
          error: action.error,
          updating: false
        };

      case UPDATE_CHARGE_SUCCESS:
        return {
          ...state,
          updating: false
        };

      case SET_CONFIRM_DATA_SUCCESS:
        return {
          ...state,
          isFetching: false,
          updating: false
        };

      case SET_COST_HOURLY_START_DATA_SUCCESS:
        data = {
          ...state.data,
          sub_stage: action.subStage,
          color: action.response.color,
          money: {
            ...state.data.money,
            start_time: action.timeStart,
            move_cost: {
              ...state.data.money.move_cost,
              start: action.timeStart,
              hours: action.hours,
              move_cost: action.newMoveCost
            },
            discount: {
              ...state.data.money.discount,
              discount: action.newDiscount1Cost,
              discount2: action.newDiscount2Cost,
              discount3: action.newDiscount3Cost,
              discountthree_p_cash_discount:
                action.newTotalCostCalculateThreePercent,
              discountfive_p_seniors_discount:
                action.newTotalCostCalculateFiveSeniorsPercent,
              discountten_p_mid_month_discount:
                action.newTotalCostCalculateTenMidMonthPercent
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.newFuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.newInsuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.newStairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.newTotalCost,
            balance_due: action.newBalanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_COST_HOURLY_BREAK_DATA_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.newMoveCost,
              hours: action.hours,
              breaks: action.timeBreak
            },
            discount: {
              ...state.data.money.discount,
              discount: action.newDiscount1Cost,
              discount2: action.newDiscount2Cost,
              discount3: action.newDiscount3Cost,
              discountthree_p_cash_discount:
                action.newTotalCostCalculateThreePercent,
              discountfive_p_seniors_discount:
                action.newTotalCostCalculateFiveSeniorsPercent,
              discountten_p_mid_month_discount:
                action.newTotalCostCalculateTenMidMonthPercent
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.newFuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.newInsuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.newStairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.newTotalCost,
            balance_due: action.newBalanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_COST_HOURLY_MINIMUM_TIME_DATA_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.newMoveCost,
              hours: action.hours,
              minimum_time: action.minimumTotalTime
            },
            discount: {
              ...state.data.money.discount,
              discount: action.newDiscount1Cost,
              discount2: action.newDiscount2Cost,
              discount3: action.newDiscount3Cost,
              discountthree_p_cash_discount:
                action.newTotalCostCalculateThreePercent,
              discountfive_p_seniors_discount:
                action.newTotalCostCalculateFiveSeniorsPercent,
              discountten_p_mid_month_discount:
                action.newTotalCostCalculateTenMidMonthPercent
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.newFuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.newInsuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.newStairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.newTotalCost,
            balance_due: action.newBalanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_ESTIMATED_WORK_TIME_DATA_SUCCESS:
        data = {
          ...state.data,
          when: {
            ...state.data.when,
            details: {
              ...state.data.details,
              estimation_time: action.estimatedWorkTime
            }
          },
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.newMoveCost,
              hours: action.hours
            },
            discount: {
              ...state.data.money.discount,
              discount: action.newDiscount1Cost,
              discount2: action.newDiscount2Cost,
              discount3: action.newDiscount3Cost,
              discountthree_p_cash_discount:
                action.newTotalCostCalculateThreePercent,
              discountfive_p_seniors_discount:
                action.newTotalCostCalculateFiveSeniorsPercent,
              discountten_p_mid_month_discount:
                action.newTotalCostCalculateTenMidMonthPercent
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.newFuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.newInsuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.newStairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.newTotalCost,
            balance_due: action.newBalanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_COST_HOURLY_TRAVEL_DATA_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.newMoveCost,
              hours: action.hours,
              travel: action.timeTravel
            },
            discount: {
              ...state.data.money.discount,
              discount: action.newDiscount1Cost,
              discount2: action.newDiscount2Cost,
              discount3: action.newDiscount3Cost,
              discountthree_p_cash_discount:
                action.newTotalCostCalculateThreePercent,
              discountfive_p_seniors_discount:
                action.newTotalCostCalculateFiveSeniorsPercent,
              discountten_p_mid_month_discount:
                action.newTotalCostCalculateTenMidMonthPercent
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.newFuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.newInsuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.newStairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.newTotalCost,
            balance_due: action.newBalanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_COST_HOURLY_STOP_DATA_SUCCESS:
        data = {
          ...state.data,
          sub_stage: action.subStage,
          color: action.response.color,
          money: {
            ...state.data.money,
            stop_time: action.timeStop,
            move_cost: {
              ...state.data.money.move_cost,
              stop: action.timeStop,
              hours: action.hours,
              move_cost: action.newMoveCost
            },
            discount: {
              ...state.data.money.discount,
              discount: action.newDiscount1Cost,
              discount2: action.newDiscount2Cost,
              discount3: action.newDiscount3Cost,
              discountthree_p_cash_discount:
                action.newTotalCostCalculateThreePercent,
              discountfive_p_seniors_discount:
                action.newTotalCostCalculateFiveSeniorsPercent,
              discountten_p_mid_month_discount:
                action.newTotalCostCalculateTenMidMonthPercent
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.newFuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.newInsuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.newStairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.newTotalCost,
            balance_due: action.newBalanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_MOVE_COST_TYPE_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              cost_type: action.value,
              hours: action.timeDiffFormatted,
              move_cost: action.moveCost
            },
            discount: {
              ...state.data.money.discount,
              discount: action.discount1Cost,
              discount2: action.discount2Cost,
              discount3: action.discount3Cost,
              discountthree_p_cash_discount:
                action.newTotalCostCalculateThreePercent,
              discountfive_p_seniors_discount:
                action.newTotalCostCalculateFiveSeniorsPercent,
              discountten_p_mid_month_discount:
                action.newTotalCostCalculateTenMidMonthPercent
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.stairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_MOVE_HOURLY_RATE_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.moveCost,
              hourly_rate: action.value
            },
            discount: {
              ...state.data.money.discount,
              discount: action.discount1Cost,
              discount2: action.discount2Cost,
              discount3: action.discount3Cost,
              discountthree_p_cash_discount:
                action.newTotalCostCalculateThreePercent,
              discountfive_p_seniors_discount:
                action.newTotalCostCalculateFiveSeniorsPercent,
              discountten_p_mid_month_discount:
                action.newTotalCostCalculateTenMidMonthPercent
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.stairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_MOVE_CARGO_WEIGHT_RATE_SUCCESS:
        data = {
          ...state.data,
          what: {
            ...state.data.what,
            cargo_weight: action.value
          },
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.moveCost
            },
            discount: {
              ...state.data.money.discount,
              discount: action.discount1Cost,
              discount2: action.discount2Cost,
              discount3: action.discount3Cost,
              discountthree_p_cash_discount:
                action.newTotalCostCalculateThreePercent,
              discountfive_p_seniors_discount:
                action.newTotalCostCalculateFiveSeniorsPercent,
              discountten_p_mid_month_discount:
                action.newTotalCostCalculateTenMidMonthPercent
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.stairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_DISCOUNT_TYPE1_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.moveCost
            },
            discount: {
              ...state.data.money.discount,
              discount_type: action.discountType,
              discount: action.discount1Cost,
              discount2: action.discount2Cost,
              discount3: action.discount3Cost
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.stairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_DISCOUNT_AMOUNT1_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.moveCost
            },
            discount: {
              ...state.data.money.discount,
              amount: action.discountAmount,
              discount: action.discount1Cost,
              discount2: action.discount2Cost,
              discount3: action.discount3Cost
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.stairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_DISCOUNT_NOTES1_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            discount: {
              ...state.data.money.discount,
              notes: action.discountNote
            }
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_DISCOUNT_TYPE2_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.moveCost
            },
            discount: {
              ...state.data.money.discount,
              discount_type2: action.discountType,
              discount: action.discount1Cost,
              discount2: action.discount2Cost,
              discount3: action.discount3Cost
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.stairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_DISCOUNT_AMOUNT2_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.moveCost
            },
            discount: {
              ...state.data.money.discount,
              amount2: action.discountAmount,
              discount: action.discount1Cost,
              discount2: action.discount2Cost,
              discount3: action.discount3Cost
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.stairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_DISCOUNT_NOTES2_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            discount: {
              ...state.data.money.discount,
              notes2: action.discountNote
            }
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_DISCOUNT_TYPE3_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.moveCost
            },
            discount: {
              ...state.data.money.discount,
              discount_type3: action.discountType,
              discount: action.discount1Cost,
              discount2: action.discount2Cost,
              discount3: action.discount3Cost
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.stairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_DISCOUNT_AMOUNT3_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.moveCost
            },
            discount: {
              ...state.data.money.discount,
              amount3: action.discountAmount,
              discount: action.discount1Cost,
              discount2: action.discount2Cost,
              discount3: action.discount3Cost
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.stairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_DISCOUNT_NOTES3_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            discount: {
              ...state.data.money.discount,
              notes3: action.discountNote
            }
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_STAIR_CHARGE_AMOUNT_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.moveCost
            },
            discount: {
              ...state.data.money.discount,
              discount: action.discount1Cost,
              discount2: action.discount2Cost,
              discount3: action.discount3Cost
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              amount: action.stairChargeAmount,
              stair_charge_cost: action.stairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };

        return {
          ...state,
          data,
          updating: false
        };

      case SET_STAIR_CHARGE_TYPE_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.moveCost
            },
            discount: {
              ...state.data.money.discount,
              discount: action.discount1Cost,
              discount2: action.discount2Cost,
              discount3: action.discount3Cost
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              type_stair: action.stairChargeType,
              stair_charge_cost: action.stairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };

        return {
          ...state,
          data,
          updating: false
        };
      case SET_STAIR_CHARGE_STAIRS_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.moveCost
            },
            discount: {
              ...state.data.money.discount,
              discount: action.discount1Cost,
              discount2: action.discount2Cost,
              discount3: action.discount3Cost
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stairs: action.stairChargeStairs,
              stair_charge_cost: action.stairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };

        return {
          ...state,
          data,
          updating: false
        };
      case SET_FUEL_TYPE_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.moveCost
            },
            discount: {
              ...state.data.money.discount,
              discount: action.discount1Cost,
              discount2: action.discount2Cost,
              discount3: action.discount3Cost
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_type: action.fuelType,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.stairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_FUEL_AMOUNT_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.moveCost
            },
            discount: {
              ...state.data.money.discount,
              discount: action.discount1Cost,
              discount2: action.discount2Cost,
              discount3: action.discount3Cost
            },
            fuel: {
              ...state.data.money.fuel,
              amount: action.fuelAmount,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.stairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_FUEL_KILOMETERS_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.moveCost
            },
            discount: {
              ...state.data.money.discount,
              discount: action.discount1Cost,
              discount2: action.discount2Cost,
              discount3: action.discount3Cost
            },
            fuel: {
              ...state.data.money.fuel,
              kilometers: action.fuelKilometers,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.stairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_INSURANCE_TYPE_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.moveCost
            },
            discount: {
              ...state.data.money.discount,
              discount: action.discount1Cost,
              discount2: action.discount2Cost,
              discount3: action.discount3Cost
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              insurance_type: action.insuranceType,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.stairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_INSURANCE_AMOUNT_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.moveCost
            },
            discount: {
              ...state.data.money.discount,
              discount: action.discount1Cost,
              discount2: action.discount2Cost,
              discount3: action.discount3Cost
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              amount: action.insuranceAmount,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.stairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_INSURANCE_VALUATION_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            move_cost: {
              ...state.data.money.move_cost,
              move_cost: action.moveCost
            },
            discount: {
              ...state.data.money.discount,
              discount: action.discount1Cost,
              discount2: action.discount2Cost,
              discount3: action.discount3Cost
            },
            fuel: {
              ...state.data.money.fuel,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              valuation: action.insuranceValuation,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              stair_charge_cost: action.stairChargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_COSTS_SELECTED_SUCCESS:
        data = {
          ...state.data,
          move: {
            ...state.data.move,
            packing_selected: action.packingSelected,
            other_cost_selected: action.otherCostSelected,
            surchage_selected: action.surchargeSelected,
            piano_surcharge_selected: action.pianoSurchargeSelected,
            tip_selected: action.tipSelected,
            fuel_cost_selected: action.fuelSelected,
            ferries_selected: action.ferriesSelected,
            settlement_selected: action.settlementSelected,
            stair_charge_selected: action.stairChargeSelected,
            insurance_selected: action.insuranceSelected,
            discount_selected: action.discount1Selected,
            discount2_selected: action.discount2Selected,
            discount3_selected: action.discount3Selected,
            three_p_cash_discount_selected: action.threePCashDiscountSelected,
            five_p_seniors_discount_selected:
              action.fivePSeniorsDiscountSelected,
            ten_p_mid_month_discount_selected:
              action.tenPMidMonthDiscountSelected,
            total_cost: action.newTotalCost,
            balance_due: action.newBalanceDue,
            gst_hst: action.gstHst,
            pst: action.pst
          },
          money: {
            ...state.data.money,
            packing_supplies: {
              ...state.data.money.packing_supplies,
              total_packing: action.packingAmount
            },
            other_cost: {
              ...state.data.money.other_cost,
              other_cost: action.otherCostAmount
            },
            surcharge: {
              ...state.data.money.surcharge,
              surcharge: action.surchargeAmount
            },
            piano_surcharge: {
              ...state.data.money.piano_surcharge,
              amount: action.pianoSurchargeAmount
            },
            tip: {
              ...state.data.money.tip,
              amount: action.tipAmount,
              tip_cost: action.tipAmount
            },
            ferries: {
              ...state.data.money.ferries,
              amount: action.ferriesAmount,
              ferry_cost: action.ferriesAmount
            },
            settlement: {
              ...state.data.money.settlement,
              amount: action.settlementAmount
            },
            fuel: {
              ...state.data.money.fuel,
              amount: action.fuelAmount,
              kilometers: action.fuelKilometers,
              fuel_type: action.fuelType,
              fuel_cost: action.fuelCost
            },
            insurance: {
              ...state.data.money.insurance,
              amount: action.insuranceAmount,
              insurance_type: action.insuranceType,
              valuation: action.insuranceValuation,
              insurance_cost: action.insuranceCost
            },
            stair_charge: {
              ...state.data.money.stair_charge,
              amount: action.stairChargeAmount,
              type_stair: action.stairChargeType,
              stairs: action.stairChargeStairs,
              stair_charge_cost: action.stairChargeCost
            },
            discount: {
              ...state.data.money.discount,
              discount_type: action.discount1Type,
              amount: action.discount1Amount,
              discount: action.discount1Cost,
              discount_type2: action.discount2Type,
              amount2: action.discount2Amount,
              discount2: action.discount2Cost,
              discount_type3: action.discount3Type,
              amount3: action.discount3Amount,
              discount3: action.discount3Cost,
              // init 3% discount
              discountthree_p_cash_discount:
                action.newTotalCostCalculateThreePercent,
              discount_typethree_p_cash_discount:
                action.discountTypethreePCashDiscount,
              amountthree_p_cash_discount: action.amountThreePCashDiscount,
              notesthree_p_cash_discount: action.notesthreePCashDiscount,
              // end 3% discount

              // init 5% discount

              discountfive_p_seniors_discount:
                action.newTotalCostCalculateFiveSeniorsPercent,
              discount_typefive_p_seniors_discount:
                action.discountTypeFivePSeniorsDiscount,
              amountfive_p_seniors_discount: action.amountFivePSeniorsDiscount,
              notesfive_p_seniors_discount: action.notesFivePSeniorsDiscount,
              // end 5% discount

              // init 10% discount
              discountten_p_mid_month_discount:
                action.newTotalCostCalculateTenMidMonthPercent,
              discount_typeten_p_mid_month_discount:
                action.discountTypeTenPMidMonthDiscount,
              amountten_p_mid_month_discount: action.amountPMidMonthDiscount,
              notesten_p_mid_month_discount: action.notesPMidMonthDiscount
              // end 10% discount
            }
          }
        };

        return {
          ...state,
          data,
          updating: false
        };

      case SET_PACKING_AMOUNT_DATA_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            packing_supplies: {
              ...state.data.money.packing_supplies,
              total_packing: action.newPackingCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.newBalanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_OTHER_COST_AMOUNT_DATA_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            other_cost: {
              ...state.data.money.other_cost,
              other_cost: action.newOtherCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.newBalanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_SURCHARGE_AMOUNT_DATA_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            surcharge: {
              ...state.data.money.surcharge,
              surcharge: action.newSurchargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.newBalanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_PIANO_SURCHARGE_DATA_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            piano_surcharge: {
              ...state.data.money.piano_surcharge,
              amount: action.newPianoSurchargeCost
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.newBalanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_FERRY_AMOUNT_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            ferries: {
              ...state.data.money.ferries,
              amount: action.ferryAmount,
              ferry_cost: action.ferryAmount
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.newBalanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_TIP_AMOUNT_DATA_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            tip: {
              ...state.data.money.tip,
              tip_cost: action.tipAmount,
              amount: action.tipAmount
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.newBalanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_SETTLEMENT_AMOUNT_DATA_SUCCESS:
        data = {
          ...state.data,
          money: {
            ...state.data.money,
            settlement: {
              ...state.data.money.settlement,
              amount: action.settlementAmount
            }
          },
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.newBalanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_PAYMENT_TYPE_DATA_SUCCESS:
        return {
          ...state,
          updating: false
        };

      case SET_PAYMENT_AMOUNT_DATA_SUCCESS:
        data = {
          ...state.data,
          move: {
            ...state.data.move,
            balance_due: action.newBalanceDue
          },
          money: {
            ...state.data.money,
            payment: action.newPayment
          },
          payment: {
            ...state.data.payment,
            type_payment: action.paymentTypeSelected,
            receiver: action.receiverSelected
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_DEPOSIT_AMOUNT_SUCCESS:
        data = {
          ...state.data,
          move: {
            ...state.data.move,
            balance_due: action.balanceDue
          },
          money: {
            ...state.data.money,
            desposit: action.depositAmount
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_GST_TAX_CHECKED_SUCCESS:
        data = {
          ...state.data,
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax,
            gst_hst_checked: action.gstTaxChecked
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_PST_TAX_CHECKED_SUCCESS:
        data = {
          ...state.data,
          move: {
            ...state.data.move,
            total_cost: action.totalCostWithTaxes,
            balance_due: action.balanceDue,
            gst_hst: action.hstTax,
            pst: action.pstTax,
            pst_checked: action.pstTaxChecked
          }
        };
        return {
          ...state,
          data,
          updating: false
        };

      case SET_COMPLETE_STAGE_DATA_SUCCESS:
        data = {
          ...state.data,
          stage: action.response.stage,
          sub_stage: action.response.sub_stage,
          color: action.response.color
        };
        return {
          ...state,
          data
        };

      case SET_SEND_INVOICE_DATA_SUCCESS:
        data = {
          ...state.data,
          stage: action.response.stage,
          sub_stage: action.response.sub_stage,
          color: action.response.color
        };
        return {
          ...state,
          data
        };

      case GET_PAYMENT_STATE_DATA_SUCCESS:
        return {
          ...state,
          payment: action.data
        };
      default:
        return state;
    }
  } else {
    return state;
  }
}
