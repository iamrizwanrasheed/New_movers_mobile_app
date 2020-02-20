import {
  MoveCostType,
  MoveHourlyRate,
  DiscoundType,
  DiscoundType2,
  DiscoundType3,
  DiscountAmount,
  DiscountAmount2,
  DiscountAmount3,
  DiscountNotes,
  DiscountNotes2,
  DiscountNotes3,
  PackingDescription,
  PackingAmount,
  OtherCostAmount,
  OtherCostDescription,
  SurchargeDescription,
  SurchargeAmount
} from "./RecalculatorsCosts";

function onChangeTextHandler(
  value,
  type,
  data,
  updateMoveCostType,
  updateMoveHourlyRate,
  updateDiscount1Type,
  updateDiscount2Type,
  updateDiscount3Type,
  updateDiscount1Amount,
  updateDiscount2Amount,
  updateDiscount3Amount,
  updateDiscount1Notes,
  updateDiscount2Notes,
  updateDiscount3Notes,
  updateCharges,
  updatePackingAmount,
  updateOtherCostAmount,
  updateSurchargeCostAmount
) {
  let newTotalCost;
  let totalCostWithTaxes;
  let newBalanceDue;
  let timeStart;
  let timeStop;
  let timeBreak;
  let timeDiff;
  let timeDiffDecimal;
  let timeDiffFormatted;
  let allCost;

  /** */
  const { data } = this.state;
  const totalTip =
    (data && data.money && data.money.tip && data.money.tip.amount) || 0;
  if (this.timeout) clearTimeout(this.timeout);
  this.timeout = setTimeout(() => {
    /** Move Cost */
    if (type === "move_cost_type") {
      MoveCostType(type, data, updateMoveCostType);
    }

    if (type === "move_hourly_rate") {
      MoveHourlyRate(data, updateMoveHourlyRate);
    }

    /** Discount */
    if (type === "discount_type") {
      DiscoundType(data, updateDiscount1Type);
    }

    if (type === "discount_type2") {
      DiscoundType2(data, updateDiscount2Type);
    }

    if (type === "discount_type3") {
      DiscoundType3(data, updateDiscount3Type);
    }

    if (type === "discount_amount") {
      DiscountAmount(data, updateDiscount1Amount);
    }

    if (type === "discount_amount2") {
      DiscountAmount2(data, updateDiscount2Amount);
    }

    if (type === "discount_amount3") {
      DiscountAmount3(data, updateDiscount3Amount);
    }

    if (type === "discount_notes") {
      DiscountNotes(data, updateDiscount1Notes);
    }

    if (type === "discount_notes2") {
      DiscountNotes2(data, updateDiscount2Notes);
    }

    if (type === "discount_notes3") {
      DiscountNotes3(data, updateDiscount3Notes);
    }

    /** Packing */
    if (type === "packing_description") {
      PackingDescription(data, updateCharges);
    }

    if (type === "packing_amount") {
      PackingAmount(data, updatePackingAmount);
    }

    /** Other Cost */
    if (type === "other_cost_description") {
      OtherCostAmount(data, updateOtherCostAmount);
    }

    if (type === "other_cost_amount") {
      OtherCostDescription(data, updateCharges);
    }

    /** Surcharge */
    if (type === "surcharge_description") {
      SurchargeDescription(data, updateCharges);
    }

    if (type === "surcharge_amount") {
      SurchargeAmount(data, updateSurchargeCostAmount);
    }

    /** Fuel type */
    if (type === "fuel_type") {
      timeStart = data.money.start_time;
      timeBreak = data.money.move_cost.breaks;
      timeStop = data.money.stop_time;
      timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
      timeDiffDecimal = timeDiff.diffInDecimal || 0;
      timeDiffFormatted = timeDiff.diffFormatted || "00:00";
      allCost = recalculateAllCosts(
        data.money.move_cost.cost_type,
        timeStop,
        timeBreak,
        data.money.move_cost.travel,
        timeDiffDecimal,
        data.when.details.estimation_time,
        data.money.move_cost.minimum_time,
        data.money.move_cost.hourly_rate,

        data.move.discount_selected,
        data.money.discount.amount,
        data.money.discount.discount_type,

        data.move.discount2_selected,
        data.money.discount.amount2,
        data.money.discount.discount_type2,

        data.move.discount3_selected,
        data.money.discount.amount3,
        data.money.discount.discount_type3,

        data.move.fuel_cost_selected,
        data.money.fuel.amount,
        value,
        data.money.fuel.kilometers,

        data.move.insurance_selected,
        data.money.insurance.insurance_type,
        data.money.insurance.amount,
        data.money.insurance.valuation,

        data.move.packing_selected,
        data.money.packing_supplies.total_packing,

        data.move.other_cost_selected,
        data.money.other_cost.other_cost,

        data.move.surchage_selected,
        data.money.surcharge.surcharge,

        data.move.ferries_selected,
        data.money.ferries.amount,

        data.move.settlement_selected,
        data.money.settlement.amount,

        data.move.tip_selected,
        data.money.tip.tip_cost,

        data.money.desposit,
        data.money.payment,

        data.province_taxes,
        data.move.pst_checked,
        data.move.gst_hst_checked,
        data.where.location_to
      );

      const fieldsToUpdate = [
        {
          fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_type]`,
          value
        },
        {
          fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
          value: allCost.newMoveCost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount]`,
          value: allCost.newDiscount1Cost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount2]`,
          value: allCost.newDiscount2Cost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount3]`,
          value: allCost.newDiscount3Cost
        },
        {
          fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
          value: allCost.newFuelCost
        },
        {
          fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
          value: allCost.newInsuranceCost
        },
        {
          fieldId: `move_record[balance_due]`,
          value: allCost.newBalanceDue
        },
        {
          fieldId: `move_record[total_cost]`,
          value: allCost.newTotalCost
        },
        {
          fieldId: `move_record[gst_hst]`,
          value: allCost.hstTax
        },
        {
          fieldId: `move_record[pst]`,
          value: allCost.pstTax
        }
      ];

      this.props.updateFuelType(
        data.move.id,
        fieldsToUpdate,
        value,
        allCost.newMoveCost,
        allCost.newDiscount1Cost,
        allCost.newDiscount2Cost,
        allCost.newDiscount3Cost,
        allCost.newFuelCost,
        allCost.newInsuranceCost,
        allCost.newTotalCost,
        allCost.hstTax,
        allCost.pstTax,
        allCost.newBalanceDue
      );
    }

    /** Fuel amount */
    if (type === "fuel_amount") {
      value = value.replace("$", "");
      value = value.replace("%", "");
      value = value || 0;

      timeStart = data.money.start_time;
      timeBreak = data.money.move_cost.breaks;
      timeStop = data.money.stop_time;
      timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
      timeDiffDecimal = timeDiff.diffInDecimal || 0;
      timeDiffFormatted = timeDiff.diffFormatted || "00:00";
      allCost = recalculateAllCosts(
        data.money.move_cost.cost_type,
        timeStop,
        timeBreak,
        data.money.move_cost.travel,
        timeDiffDecimal,
        data.when.details.estimation_time,
        data.money.move_cost.minimum_time,
        data.money.move_cost.hourly_rate,

        data.move.discount_selected,
        data.money.discount.amount,
        data.money.discount.discount_type,

        data.move.discount2_selected,
        data.money.discount.amount2,
        data.money.discount.discount_type2,

        data.move.discount3_selected,
        data.money.discount.amount3,
        data.money.discount.discount_type3,

        data.move.fuel_cost_selected,
        value,
        data.money.fuel.fuel_type,
        data.money.fuel.kilometers,

        data.move.insurance_selected,
        data.money.insurance.insurance_type,
        data.money.insurance.amount,
        data.money.insurance.valuation,

        data.move.packing_selected,
        data.money.packing_supplies.total_packing,

        data.move.other_cost_selected,
        data.money.other_cost.other_cost,

        data.move.surchage_selected,
        data.money.surcharge.surcharge,

        data.move.ferries_selected,
        data.money.ferries.amount,

        data.move.settlement_selected,
        data.money.settlement.amount,

        data.move.tip_selected,
        data.money.tip.tip_cost,

        data.money.desposit,
        data.money.payment,

        data.province_taxes,
        data.move.pst_checked,
        data.move.gst_hst_checked,
        data.where.location_to
      );

      const fieldsToUpdate = [
        {
          fieldId: `fuel_cost[${data.money.move_cost.id}][amount]`,
          value
        },
        {
          fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
          value: allCost.newMoveCost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount]`,
          value: allCost.newDiscount1Cost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount2]`,
          value: allCost.newDiscount2Cost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount3]`,
          value: allCost.newDiscount3Cost
        },
        {
          fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
          value: allCost.newFuelCost
        },
        {
          fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
          value: allCost.newInsuranceCost
        },
        {
          fieldId: `move_record[balance_due]`,
          value: allCost.newBalanceDue
        },
        {
          fieldId: `move_record[total_cost]`,
          value: allCost.newTotalCost
        },
        {
          fieldId: `move_record[gst_hst]`,
          value: allCost.hstTax
        },
        {
          fieldId: `move_record[pst]`,
          value: allCost.pstTax
        }
      ];

      this.props.updateFuelAmount(
        data.move.id,
        fieldsToUpdate,
        value,
        allCost.newMoveCost,
        allCost.newDiscount1Cost,
        allCost.newDiscount2Cost,
        allCost.newDiscount3Cost,
        allCost.newFuelCost,
        allCost.newInsuranceCost,
        allCost.newTotalCost,
        allCost.hstTax,
        allCost.pstTax,
        allCost.newBalanceDue
      );
    }

    /** Fuel type */
    if (type === "fuel_kilometers") {
      value = value.replace("km", "");
      value = value || 0;
      timeStart = data.money.start_time;
      timeBreak = data.money.move_cost.breaks;
      timeStop = data.money.stop_time;
      timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
      timeDiffDecimal = timeDiff.diffInDecimal || 0;
      timeDiffFormatted = timeDiff.diffFormatted || "00:00";
      allCost = recalculateAllCosts(
        data.money.move_cost.cost_type,
        timeStop,
        timeBreak,
        data.money.move_cost.travel,
        timeDiffDecimal,
        data.when.details.estimation_time,
        data.money.move_cost.minimum_time,
        data.money.move_cost.hourly_rate,

        data.move.discount_selected,
        data.money.discount.amount,
        data.money.discount.discount_type,

        data.move.discount2_selected,
        data.money.discount.amount2,
        data.money.discount.discount_type2,

        data.move.discount3_selected,
        data.money.discount.amount3,
        data.money.discount.discount_type3,

        data.move.fuel_cost_selected,
        data.money.fuel.amount,
        data.money.fuel.fuel_type,
        value,

        data.move.insurance_selected,
        data.money.insurance.insurance_type,
        data.money.insurance.amount,
        data.money.insurance.valuation,

        data.move.packing_selected,
        data.money.packing_supplies.total_packing,

        data.move.other_cost_selected,
        data.money.other_cost.other_cost,

        data.move.surchage_selected,
        data.money.surcharge.surcharge,

        data.move.ferries_selected,
        data.money.ferries.amount,

        data.move.settlement_selected,
        data.money.settlement.amount,

        data.move.tip_selected,
        data.money.tip.tip_cost,

        data.money.desposit,
        data.money.payment,

        data.province_taxes,
        data.move.pst_checked,
        data.move.gst_hst_checked,
        data.where.location_to
      );

      const fieldsToUpdate = [
        {
          fieldId: `fuel_cost[${data.money.move_cost.id}][kilometers]`,
          value
        },
        {
          fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
          value: allCost.newMoveCost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount]`,
          value: allCost.newDiscount1Cost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount2]`,
          value: allCost.newDiscount2Cost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount3]`,
          value: allCost.newDiscount3Cost
        },
        {
          fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
          value: allCost.newFuelCost
        },
        {
          fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
          value: allCost.newInsuranceCost
        },
        {
          fieldId: `move_record[balance_due]`,
          value: allCost.newBalanceDue
        },
        {
          fieldId: `move_record[total_cost]`,
          value: allCost.newTotalCost
        },
        {
          fieldId: `move_record[gst_hst]`,
          value: allCost.hstTax
        },
        {
          fieldId: `move_record[pst]`,
          value: allCost.pstTax
        }
      ];

      this.props.updateFuelKilometers(
        data.move.id,
        fieldsToUpdate,
        value,
        allCost.newMoveCost,
        allCost.newDiscount1Cost,
        allCost.newDiscount2Cost,
        allCost.newDiscount3Cost,
        allCost.newFuelCost,
        allCost.newInsuranceCost,
        allCost.newTotalCost,
        allCost.hstTax,
        allCost.pstTax,
        allCost.newBalanceDue
      );
    }

    /** Insurance type */
    if (type === "insurance_type") {
      timeStart = data.money.start_time;
      timeBreak = data.money.move_cost.breaks;
      timeStop = data.money.stop_time;
      timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
      timeDiffDecimal = timeDiff.diffInDecimal || 0;
      timeDiffFormatted = timeDiff.diffFormatted || "00:00";
      allCost = recalculateAllCosts(
        data.money.move_cost.cost_type,
        timeStop,
        timeBreak,
        data.money.move_cost.travel,
        timeDiffDecimal,
        data.when.details.estimation_time,
        data.money.move_cost.minimum_time,
        data.money.move_cost.hourly_rate,

        data.move.discount_selected,
        data.money.discount.amount,
        data.money.discount.discount_type,

        data.move.discount2_selected,
        data.money.discount.amount2,
        data.money.discount.discount_type2,

        data.move.discount3_selected,
        data.money.discount.amount3,
        data.money.discount.discount_type3,

        data.move.fuel_cost_selected,
        data.money.fuel.amount,
        data.money.fuel.fuel_type,
        data.money.fuel.kilometers,

        data.move.insurance_selected,
        value,
        data.money.insurance.amount,
        data.money.insurance.valuation,

        data.move.packing_selected,
        data.money.packing_supplies.total_packing,

        data.move.other_cost_selected,
        data.money.other_cost.other_cost,

        data.move.surchage_selected,
        data.money.surcharge.surcharge,

        data.move.ferries_selected,
        data.money.ferries.amount,

        data.move.settlement_selected,
        data.money.settlement.amount,

        data.move.tip_selected,
        data.money.tip.tip_cost,

        data.money.desposit,
        data.money.payment,

        data.province_taxes,
        data.move.pst_checked,
        data.move.gst_hst_checked,
        data.where.location_to
      );

      const fieldsToUpdate = [
        {
          fieldId: `insurance[${data.money.move_cost.id}][insurance_type]`,
          value
        },
        {
          fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
          value: allCost.newMoveCost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount]`,
          value: allCost.newDiscount1Cost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount2]`,
          value: allCost.newDiscount2Cost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount3]`,
          value: allCost.newDiscount3Cost
        },
        {
          fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
          value: allCost.newFuelCost
        },
        {
          fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
          value: allCost.newInsuranceCost
        },
        {
          fieldId: `move_record[balance_due]`,
          value: allCost.newBalanceDue
        },
        {
          fieldId: `move_record[total_cost]`,
          value: allCost.newTotalCost
        },
        {
          fieldId: `move_record[gst_hst]`,
          value: allCost.hstTax
        },
        {
          fieldId: `move_record[pst]`,
          value: allCost.pstTax
        }
      ];

      this.props.updateInsuranceType(
        data.move.id,
        fieldsToUpdate,
        value,
        allCost.newMoveCost,
        allCost.newDiscount1Cost,
        allCost.newDiscount2Cost,
        allCost.newDiscount3Cost,
        allCost.newFuelCost,
        allCost.newInsuranceCost,
        allCost.newTotalCost,
        allCost.hstTax,
        allCost.pstTax,
        allCost.newBalanceDue
      );
    }

    /** Insurance amount */
    if (type === "insurance_amount") {
      value = value.replace("$", "");
      value = value.replace("%", "");
      value = value || 0;

      timeStart = data.money.start_time;
      timeBreak = data.money.move_cost.breaks;
      timeStop = data.money.stop_time;
      timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
      timeDiffDecimal = timeDiff.diffInDecimal || 0;
      timeDiffFormatted = timeDiff.diffFormatted || "00:00";
      allCost = recalculateAllCosts(
        data.money.move_cost.cost_type,
        timeStop,
        timeBreak,
        data.money.move_cost.travel,
        timeDiffDecimal,
        data.when.details.estimation_time,
        data.money.move_cost.minimum_time,
        data.money.move_cost.hourly_rate,

        data.move.discount_selected,
        data.money.discount.amount,
        data.money.discount.discount_type,

        data.move.discount2_selected,
        data.money.discount.amount2,
        data.money.discount.discount_type2,

        data.move.discount3_selected,
        data.money.discount.amount3,
        data.money.discount.discount_type3,

        data.move.fuel_cost_selected,
        data.money.fuel.amount,
        data.money.fuel.fuel_type,
        data.money.fuel.kilometers,

        data.move.insurance_selected,
        data.money.insurance.insurance_type,
        value,
        data.money.insurance.valuation,

        data.move.packing_selected,
        data.money.packing_supplies.total_packing,

        data.move.other_cost_selected,
        data.money.other_cost.other_cost,

        data.move.surchage_selected,
        data.money.surcharge.surcharge,

        data.move.ferries_selected,
        data.money.ferries.amount,

        data.move.settlement_selected,
        data.money.settlement.amount,

        data.move.tip_selected,
        data.money.tip.tip_cost,

        data.money.desposit,
        data.money.payment,

        data.province_taxes,
        data.move.pst_checked,
        data.move.gst_hst_checked,
        data.where.location_to
      );

      const fieldsToUpdate = [
        {
          fieldId: `insurance[${data.money.move_cost.id}][amount]`,
          value
        },
        {
          fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
          value: allCost.newMoveCost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount]`,
          value: allCost.newDiscount1Cost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount2]`,
          value: allCost.newDiscount2Cost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount3]`,
          value: allCost.newDiscount3Cost
        },
        {
          fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
          value: allCost.newFuelCost
        },
        {
          fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
          value: allCost.newInsuranceCost
        },
        {
          fieldId: `move_record[balance_due]`,
          value: allCost.newBalanceDue
        },
        {
          fieldId: `move_record[total_cost]`,
          value: allCost.newTotalCost
        },
        {
          fieldId: `move_record[gst_hst]`,
          value: allCost.hstTax
        },
        {
          fieldId: `move_record[pst]`,
          value: allCost.pstTax
        }
      ];

      this.props.updateInsuranceAmount(
        data.move.id,
        fieldsToUpdate,
        value,
        allCost.newMoveCost,
        allCost.newDiscount1Cost,
        allCost.newDiscount2Cost,
        allCost.newDiscount3Cost,
        allCost.newFuelCost,
        allCost.newInsuranceCost,
        allCost.newTotalCost,
        allCost.hstTax,
        allCost.pstTax,
        allCost.newBalanceDue
      );
    }

    /** Insurance valuation */
    if (type === "insurance_valuation") {
      timeStart = data.money.start_time;
      timeBreak = data.money.move_cost.breaks;
      timeStop = data.money.stop_time;
      timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
      timeDiffDecimal = timeDiff.diffInDecimal || 0;
      timeDiffFormatted = timeDiff.diffFormatted || "00:00";
      allCost = recalculateAllCosts(
        data.money.move_cost.cost_type,
        timeStop,
        timeBreak,
        data.money.move_cost.travel,
        timeDiffDecimal,
        data.when.details.estimation_time,
        data.money.move_cost.minimum_time,
        data.money.move_cost.hourly_rate,

        data.move.discount_selected,
        data.money.discount.amount,
        data.money.discount.discount_type,

        data.move.discount2_selected,
        data.money.discount.amount2,
        data.money.discount.discount_type2,

        data.move.discount3_selected,
        data.money.discount.amount3,
        data.money.discount.discount_type3,

        data.move.fuel_cost_selected,
        data.money.fuel.amount,
        data.money.fuel.fuel_type,
        data.money.fuel.kilometers,

        data.move.insurance_selected,
        data.money.insurance.insurance_type,
        data.money.insurance.amount,
        value,

        data.move.packing_selected,
        data.money.packing_supplies.total_packing,

        data.move.other_cost_selected,
        data.money.other_cost.other_cost,

        data.move.surchage_selected,
        data.money.surcharge.surcharge,

        data.move.ferries_selected,
        data.money.ferries.amount,

        data.move.settlement_selected,
        data.money.settlement.amount,

        data.move.tip_selected,
        data.money.tip.tip_cost,

        data.money.desposit,
        data.money.payment,

        data.province_taxes,
        data.move.pst_checked,
        data.move.gst_hst_checked,
        data.where.location_to
      );

      const fieldsToUpdate = [
        {
          fieldId: `insurance[${data.money.move_cost.id}][valuation]`,
          value
        },
        {
          fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
          value: allCost.newMoveCost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount]`,
          value: allCost.newDiscount1Cost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount2]`,
          value: allCost.newDiscount2Cost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount3]`,
          value: allCost.newDiscount3Cost
        },
        {
          fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
          value: allCost.newFuelCost
        },
        {
          fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
          value: allCost.newInsuranceCost
        },
        {
          fieldId: `move_record[balance_due]`,
          value: allCost.newBalanceDue
        },
        {
          fieldId: `move_record[total_cost]`,
          value: allCost.newTotalCost
        },
        {
          fieldId: `move_record[gst_hst]`,
          value: allCost.hstTax
        },
        {
          fieldId: `move_record[pst]`,
          value: allCost.pstTax
        }
      ];

      this.props.updateInsuranceValuation(
        data.move.id,
        fieldsToUpdate,
        value,
        allCost.newMoveCost,
        allCost.newDiscount1Cost,
        allCost.newDiscount2Cost,
        allCost.newDiscount3Cost,
        allCost.newFuelCost,
        allCost.newInsuranceCost,
        allCost.newTotalCost,
        allCost.hstTax,
        allCost.pstTax,
        allCost.newBalanceDue
      );
    }

    /** Ferry amount */
    if (type === "ferry_amount") {
      value = value.replace("$", "");
      value = value.replace("%", "");
      value = value || 0;

      newTotalCost =
        parseFloat(data.move.total_cost) -
        parseFloat(data.move.gst_hst) -
        parseFloat(data.move.pst);
      newTotalCost =
        parseFloat(newTotalCost) -
        parseFloat(data.money.ferries.amount || 0) +
        parseFloat(value);
      // Calculate total taxes to show on app, provide to the function the total cost - the total tip (not affect on taxes calculation)
      const stopLocationListLength = data.where.location_to.length;
      const lastStopLocationProvince =
        stopLocationListLength > 0
          ? data.where.location_to[stopLocationListLength - 1].province
          : "";
      var { taxCost, pstTax, hstTax } = calculateTaxes(
        data.move.pst_checked,
        data.move.gst_hst_checked,
        data.province_taxes,
        lastStopLocationProvince,
        data.money.packing_supplies.total_packing || 0,
        newTotalCost - totalTip
      );

      totalCostWithTaxes = parseFloat(newTotalCost) + parseFloat(taxCost);
      newBalanceDue =
        parseFloat(data.move.balance_due) -
        parseFloat(data.move.total_cost) +
        parseFloat(totalCostWithTaxes);
      const fieldsToUpdate = [
        {
          fieldId: `cost_hourly[${data.money.move_cost.id}][start]`,
          value: data.money.start_time
        },
        {
          fieldId: `cost_hourly[${data.money.move_cost.id}][stop]`,
          value: data.money.stop_time
        },
        {
          fieldId: `cost_hourly[${data.money.move_cost.id}][breaks]`,
          value: data.money.move_cost.breaks
        },
        {
          fieldId: `ferry[${data.money.ferries.id}][amount]`,
          value
        },
        {
          fieldId: `ferry[${data.money.ferries.id}][ferry_cost]`,
          value
        },
        {
          fieldId: `move_record[total_cost]`,
          value: totalCostWithTaxes
        },
        {
          fieldId: `move_record[balance_due]`,
          value: newBalanceDue
        },
        {
          fieldId: `move_record[pst]`,
          value: pstTax
        },
        {
          fieldId: `move_record[gst_hst]`,
          value: hstTax
        }
      ];

      this.props.updateFerryCostAmount(
        data.move.id,
        fieldsToUpdate,
        value,
        totalCostWithTaxes,
        newBalanceDue,
        pstTax,
        hstTax
      );
    }

    /** Tip */
    if (type === "tip_amount") {
      value = value.replace("$", "");
      value = value.replace("%", "");
      value = value || 0;

      newTotalCost =
        parseFloat(data.move.total_cost) -
        parseFloat(data.move.gst_hst) -
        parseFloat(data.move.pst);
      newTotalCost =
        parseFloat(newTotalCost) -
        parseFloat(data.money.tip.amount || 0) +
        parseFloat(value);
      // Calculate total taxes to show on app, provide to the function the total cost - the total tip (not affect on taxes calculation)
      const stopLocationListLength = data.where.location_to.length;
      const lastStopLocationProvince =
        stopLocationListLength > 0
          ? data.where.location_to[stopLocationListLength - 1].province
          : "";
      var { taxCost, pstTax, hstTax } = calculateTaxes(
        data.move.pst_checked,
        data.move.gst_hst_checked,
        data.province_taxes,
        lastStopLocationProvince,
        data.money.packing_supplies.total_packing || 0,
        newTotalCost - value
      );
      totalCostWithTaxes = parseFloat(newTotalCost) + parseFloat(taxCost);
      newBalanceDue =
        parseFloat(data.move.balance_due) -
        parseFloat(data.move.total_cost) +
        parseFloat(totalCostWithTaxes);
      const fieldsToUpdate = [
        {
          fieldId: `cost_hourly[${data.money.move_cost.id}][start]`,
          value: data.money.start_time
        },
        {
          fieldId: `cost_hourly[${data.money.move_cost.id}][stop]`,
          value: data.money.stop_time
        },
        {
          fieldId: `cost_hourly[${data.money.move_cost.id}][breaks]`,
          value: data.money.move_cost.breaks
        },
        {
          fieldId: `tip[${data.money.tip.id}][amount]`,
          value
        },
        {
          fieldId: `tip[${data.money.tip.id}][tip_cost]`,
          value
        },
        {
          fieldId: `move_record[total_cost]`,
          value: totalCostWithTaxes
        },
        {
          fieldId: `move_record[balance_due]`,
          value: newBalanceDue
        },
        {
          fieldId: `move_record[pst]`,
          value: pstTax
        },
        {
          fieldId: `move_record[gst_hst]`,
          value: hstTax
        }
      ];

      this.props.updateTipCostAmount(
        data.move.id,
        fieldsToUpdate,
        value,
        totalCostWithTaxes,
        newBalanceDue,
        pstTax,
        hstTax
      );
    }

    /** Settlement */
    if (type === "settlement_amount") {
      // Split value to get confirmation (eg. true_$12345, false_12345)
      const splittedSettlement = value && value.split("_");
      const sendConfirm =
        splittedSettlement.length > 0 ? splittedSettlement[0] : "";
      value = splittedSettlement.length > 0 ? splittedSettlement[1] : 0;
      value = value.replace("$", "");
      value = value || 0;

      newTotalCost =
        parseFloat(data.move.total_cost) -
        parseFloat(data.move.gst_hst) -
        parseFloat(data.move.pst);
      newTotalCost =
        parseFloat(newTotalCost) +
        parseFloat(data.money.settlement.amount || 0) -
        parseFloat(value);
      // Calculate total taxes to show on app, provide to the function the total cost - the total tip (not affect on taxes calculation)
      const stopLocationListLength = data.where.location_to.length;
      const lastStopLocationProvince =
        stopLocationListLength > 0
          ? data.where.location_to[stopLocationListLength - 1].province
          : "";
      var { taxCost, pstTax, hstTax } = calculateTaxes(
        data.move.pst_checked,
        data.move.gst_hst_checked,
        data.province_taxes,
        lastStopLocationProvince,
        data.money.packing_supplies.total_packing || 0,
        newTotalCost - data.money.tip.tip_cost
      );
      totalCostWithTaxes = parseFloat(newTotalCost) + parseFloat(taxCost);
      newBalanceDue =
        parseFloat(data.move.balance_due) -
        parseFloat(data.move.total_cost) +
        parseFloat(totalCostWithTaxes);
      const fieldsToUpdate = [
        {
          fieldId: `cost_hourly[${data.money.move_cost.id}][start]`,
          value: data.money.start_time
        },
        {
          fieldId: `cost_hourly[${data.money.move_cost.id}][stop]`,
          value: data.money.stop_time
        },
        {
          fieldId: `cost_hourly[${data.money.move_cost.id}][breaks]`,
          value: data.money.move_cost.breaks
        },
        {
          fieldId: `settlement[${data.money.settlement.id}][amount]`,
          value
        },
        {
          fieldId: `move_record[total_cost]`,
          value: totalCostWithTaxes
        },
        {
          fieldId: `move_record[balance_due]`,
          value: newBalanceDue
        },
        {
          fieldId: `move_record[pst]`,
          value: pstTax
        },
        {
          fieldId: `move_record[gst_hst]`,
          value: hstTax
        }
      ];

      this.props.updateSettlementCostAmount(
        data.move.id,
        data.money.settlement.id,
        fieldsToUpdate,
        value,
        totalCostWithTaxes,
        newBalanceDue,
        pstTax,
        hstTax,
        sendConfirm
      );
    }

    /** Insurance valuation */
    if (type === "deposit") {
      value = value.replace("$", "");
      value = value || 0;
      timeStart = data.money.start_time;
      timeBreak = data.money.move_cost.breaks;
      timeStop = data.money.stop_time;
      timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
      timeDiffDecimal = timeDiff.diffInDecimal || 0;
      timeDiffFormatted = timeDiff.diffFormatted || "00:00";
      allCost = recalculateAllCosts(
        data.money.move_cost.cost_type,
        timeStop,
        timeBreak,
        data.money.move_cost.travel,
        timeDiffDecimal,
        data.when.details.estimation_time,
        data.money.move_cost.minimum_time,
        data.money.move_cost.hourly_rate,

        data.move.discount_selected,
        data.money.discount.amount,
        data.money.discount.discount_type,

        data.move.discount2_selected,
        data.money.discount.amount2,
        data.money.discount.discount_type2,

        data.move.discount3_selected,
        data.money.discount.amount3,
        data.money.discount.discount_type3,

        data.move.fuel_cost_selected,
        data.money.fuel.amount,
        data.money.fuel.fuel_type,
        data.money.fuel.kilometers,

        data.move.insurance_selected,
        data.money.insurance.insurance_type,
        data.money.insurance.amount,
        data.money.insurance.valuation,

        data.move.packing_selected,
        data.money.packing_supplies.total_packing,

        data.move.other_cost_selected,
        data.money.other_cost.other_cost,

        data.move.surchage_selected,
        data.money.surcharge.surcharge,

        data.move.ferries_selected,
        data.money.ferries.amount,

        data.move.settlement_selected,
        data.money.settlement.amount,

        data.move.tip_selected,
        data.money.tip.tip_cost,

        value,
        data.money.payment,

        data.province_taxes,
        data.move.pst_checked,
        data.move.gst_hst_checked,
        data.where.location_to
      );

      const fieldsToUpdate = [
        {
          fieldId: `move_record[deposit]`,
          value
        },
        {
          fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
          value: allCost.newMoveCost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount]`,
          value: allCost.newDiscount1Cost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount2]`,
          value: allCost.newDiscount2Cost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount3]`,
          value: allCost.newDiscount3Cost
        },
        {
          fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
          value: allCost.newFuelCost
        },
        {
          fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
          value: allCost.newInsuranceCost
        },
        {
          fieldId: `move_record[balance_due]`,
          value: allCost.newBalanceDue
        },
        {
          fieldId: `move_record[total_cost]`,
          value: allCost.newTotalCost
        },
        {
          fieldId: `move_record[gst_hst]`,
          value: allCost.hstTax
        },
        {
          fieldId: `move_record[pst]`,
          value: allCost.pstTax
        }
      ];

      this.props.updateDeposit(
        data.move.id,
        fieldsToUpdate,
        value,
        allCost.newMoveCost,
        allCost.newDiscount1Cost,
        allCost.newDiscount2Cost,
        allCost.newDiscount3Cost,
        allCost.newFuelCost,
        allCost.newInsuranceCost,
        allCost.newTotalCost,
        allCost.hstTax,
        allCost.pstTax,
        allCost.newBalanceDue
      );
    }

    /** Tax gst checked */
    if (type === "tax_gst_checked") {
      timeStart = data.money.start_time;
      timeBreak = data.money.move_cost.breaks;
      timeStop = data.money.stop_time;
      timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
      timeDiffDecimal = timeDiff.diffInDecimal || 0;
      timeDiffFormatted = timeDiff.diffFormatted || "00:00";
      allCost = recalculateAllCosts(
        data.money.move_cost.cost_type,
        timeStop,
        timeBreak,
        data.money.move_cost.travel,
        timeDiffDecimal,
        data.when.details.estimation_time,
        data.money.move_cost.minimum_time,
        data.money.move_cost.hourly_rate,

        data.move.discount_selected,
        data.money.discount.amount,
        data.money.discount.discount_type,

        data.move.discount2_selected,
        data.money.discount.amount2,
        data.money.discount.discount_type2,

        data.move.discount3_selected,
        data.money.discount.amount3,
        data.money.discount.discount_type3,

        data.move.fuel_cost_selected,
        data.money.fuel.amount,
        data.money.fuel.fuel_type,
        data.money.fuel.kilometers,

        data.move.insurance_selected,
        data.money.insurance.insurance_type,
        data.money.insurance.amount,
        data.money.insurance.valuation,

        data.move.packing_selected,
        data.money.packing_supplies.total_packing,

        data.move.other_cost_selected,
        data.money.other_cost.other_cost,

        data.move.surchage_selected,
        data.money.surcharge.surcharge,

        data.move.ferries_selected,
        data.money.ferries.amount,

        data.move.settlement_selected,
        data.money.settlement.amount,

        data.move.tip_selected,
        data.money.tip.tip_cost,

        data.money.desposit,
        data.money.payment,

        data.province_taxes,
        data.move.pst_checked,
        value,
        data.where.location_to
      );

      const fieldsToUpdate = [
        {
          fieldId: `move_record[gst_hst_checked]`,
          value
        },
        {
          fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
          value: allCost.newMoveCost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount]`,
          value: allCost.newDiscount1Cost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount2]`,
          value: allCost.newDiscount2Cost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount3]`,
          value: allCost.newDiscount3Cost
        },
        {
          fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
          value: allCost.newFuelCost
        },
        {
          fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
          value: allCost.newInsuranceCost
        },
        {
          fieldId: `move_record[balance_due]`,
          value: allCost.newBalanceDue
        },
        {
          fieldId: `move_record[total_cost]`,
          value: allCost.newTotalCost
        },
        {
          fieldId: `move_record[gst_hst]`,
          value: allCost.hstTax
        },
        {
          fieldId: `move_record[pst]`,
          value: allCost.pstTax
        }
      ];

      this.props.updateGstTaxChecked(
        data.move.id,
        fieldsToUpdate,
        value,
        allCost.newMoveCost,
        allCost.newDiscount1Cost,
        allCost.newDiscount2Cost,
        allCost.newDiscount3Cost,
        allCost.newFuelCost,
        allCost.newInsuranceCost,
        allCost.newTotalCost,
        allCost.hstTax,
        allCost.pstTax,
        allCost.newBalanceDue
      );
    }

    /** Tax gst checked */
    if (type === "tax_pst_checked") {
      timeStart = data.money.start_time;
      timeBreak = data.money.move_cost.breaks;
      timeStop = data.money.stop_time;
      timeDiff = timeStop ? getTimeDiff(timeStart, timeStop) : 0;
      timeDiffDecimal = timeDiff.diffInDecimal || 0;
      timeDiffFormatted = timeDiff.diffFormatted || "00:00";
      allCost = recalculateAllCosts(
        data.money.move_cost.cost_type,
        timeStop,
        timeBreak,
        data.money.move_cost.travel,
        timeDiffDecimal,
        data.when.details.estimation_time,
        data.money.move_cost.minimum_time,
        data.money.move_cost.hourly_rate,

        data.move.discount_selected,
        data.money.discount.amount,
        data.money.discount.discount_type,

        data.move.discount2_selected,
        data.money.discount.amount2,
        data.money.discount.discount_type2,

        data.move.discount3_selected,
        data.money.discount.amount3,
        data.money.discount.discount_type3,

        data.move.fuel_cost_selected,
        data.money.fuel.amount,
        data.money.fuel.fuel_type,
        data.money.fuel.kilometers,

        data.move.insurance_selected,
        data.money.insurance.insurance_type,
        data.money.insurance.amount,
        data.money.insurance.valuation,

        data.move.packing_selected,
        data.money.packing_supplies.total_packing,

        data.move.other_cost_selected,
        data.money.other_cost.other_cost,

        data.move.surchage_selected,
        data.money.surcharge.surcharge,

        data.move.ferries_selected,
        data.money.ferries.amount,

        data.move.settlement_selected,
        data.money.settlement.amount,

        data.move.tip_selected,
        data.money.tip.tip_cost,

        data.money.desposit,
        data.money.payment,

        data.province_taxes,
        value,
        data.move.gst_hst_checked,
        data.where.location_to
      );

      const fieldsToUpdate = [
        {
          fieldId: `move_record[pst_checked]`,
          value
        },
        {
          fieldId: `cost_hourly[${data.money.move_cost.id}][move_cost]`,
          value: allCost.newMoveCost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount]`,
          value: allCost.newDiscount1Cost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount2]`,
          value: allCost.newDiscount2Cost
        },
        {
          fieldId: `discount[${data.money.move_cost.id}][discount3]`,
          value: allCost.newDiscount3Cost
        },
        {
          fieldId: `fuel_cost[${data.money.move_cost.id}][fuel_cost]`,
          value: allCost.newFuelCost
        },
        {
          fieldId: `insurance[${data.money.move_cost.id}][insurance_cost]`,
          value: allCost.newInsuranceCost
        },
        {
          fieldId: `move_record[balance_due]`,
          value: allCost.newBalanceDue
        },
        {
          fieldId: `move_record[total_cost]`,
          value: allCost.newTotalCost
        },
        {
          fieldId: `move_record[gst_hst]`,
          value: allCost.hstTax
        },
        {
          fieldId: `move_record[pst]`,
          value: allCost.pstTax
        }
      ];

      this.props.updatePstTaxChecked(
        data.move.id,
        fieldsToUpdate,
        value,
        allCost.newMoveCost,
        allCost.newDiscount1Cost,
        allCost.newDiscount2Cost,
        allCost.newDiscount3Cost,
        allCost.newFuelCost,
        allCost.newInsuranceCost,
        allCost.newTotalCost,
        allCost.hstTax,
        allCost.pstTax,
        allCost.newBalanceDue
      );
    }
  }, 1500);
}
