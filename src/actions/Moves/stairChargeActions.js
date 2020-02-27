// import { AsyncStorage } from "react-native";
// import {
//   SET_STAIR_CHARGE_AMOUNT_SUCCESS,
//   SET_STAIR_CHARGE_TYPE_SUCCESS,
//   SET_STAIR_CHARGE_STAIRS_SUCCESS
// } from "../../constants/ActionType";
// import { updateMoveDetails } from "../../api";

// import {
//   updateData,
//   updateDataError,
//   updateDataFailure
// } from "./moveDetailAction";

// export const setStairChargeTypeSuccess = (
//   item,
//   stairChargeType,
//   moveCost,
//   discount1Cost,
//   discount2Cost,
//   discount3Cost,
//   fuelCost,
//   insuranceCost,
//   stairChargeCost,
//   totalCostWithTaxes,
//   hstTax,
//   pstTax,
//   balanceDue
// ) => ({
//   type: SET_STAIR_CHARGE_TYPE_SUCCESS,
//   item,
//   stairChargeType,
//   moveCost,
//   discount1Cost,
//   discount2Cost,
//   discount3Cost,
//   fuelCost,
//   insuranceCost,
//   stairChargeCost,
//   totalCostWithTaxes,
//   hstTax,
//   pstTax,
//   balanceDue
// });

// export const setStairChargeAmountSuccess = (
//   item,
//   stairChargeAmount,
//   moveCost,
//   discount1Cost,
//   discount2Cost,
//   discount3Cost,
//   fuelCost,
//   insuranceCost,
//   stairChargeCost,
//   totalCostWithTaxes,
//   hstTax,
//   pstTax,
//   balanceDue
// ) => ({
//   type: SET_STAIR_CHARGE_AMOUNT_SUCCESS,
//   item,
//   stairChargeAmount,
//   moveCost,
//   discount1Cost,
//   discount2Cost,
//   discount3Cost,
//   fuelCost,
//   insuranceCost,
//   stairChargeCost,
//   totalCostWithTaxes,
//   hstTax,
//   pstTax,
//   balanceDue
// });

// const setStairChargeStairSuccess = (
//   item,
//   stairChargeStair,
//   moveCost,
//   discount1Cost,
//   discount2Cost,
//   discount3Cost,
//   fuelCost,
//   insuranceCost,
//   stairChargeCost,
//   totalCostWithTaxes,
//   hstTax,
//   pstTax,
//   balanceDue
// ) => ({
//   type: SET_STAIR_CHARGE_STAIRS_SUCCESS,
//   item,
//   stairChargeStair,
//   moveCost,
//   discount1Cost,
//   discount2Cost,
//   discount3Cost,
//   fuelCost,
//   insuranceCost,
//   stairChargeCost,
//   totalCostWithTaxes,
//   hstTax,
//   pstTax,
//   balanceDue
// });

// // here

// const updateStairChargeType = (
//   moveId,
//   fieldsToUpdate,
//   stairChargeType,
//   newMoveCost,
//   newDiscount1Cost,
//   newDiscount2Cost,
//   newDiscount3Cost,
//   newFuelCost,
//   newInsuranceCost,
//   newStairChargeCost,
//   newTotalCost,
//   hstTax,
//   pstTax,
//   newBalanceDue
// ) => dispatch => {
//   dispatch(updateData("MOVEDETAIL"));
//   AsyncStorage.getItem("access_token", (err, token) => {
//     AsyncStorage.getItem("company", (err, company) => {
//       updateMoveDetails(token, company, moveId, fieldsToUpdate, [])
//         .then(response => {
//           console.log(response);
//           if (response.status === "ok") {
//             dispatch(
//               setStairChargeTypeSuccess(
//                 "MOVEDETAIL",
//                 stairChargeType,
//                 newMoveCost,
//                 newDiscount1Cost,
//                 newDiscount2Cost,
//                 newDiscount3Cost,
//                 newFuelCost,
//                 newInsuranceCost,
//                 newStairChargeCost,
//                 newTotalCost,
//                 hstTax,
//                 pstTax,
//                 newBalanceDue
//               )
//             );
//           } else {
//             dispatch(updateDataError("MOVEDETAIL", response.error));
//           }
//         })
//         .catch(err => {
//           dispatch(updateDataFailure("MOVEDETAIL"));
//         });
//     });
//   });
// };

// const updateStairChargeAmount = (
//   moveId,
//   fieldsToUpdate,
//   stairChargeAmount,
//   newMoveCost,
//   newDiscount1Cost,
//   newDiscount2Cost,
//   newDiscount3Cost,
//   newFuelCost,
//   newInsuranceCost,
//   newStairChargeCost,
//   newTotalCost,
//   hstTax,
//   pstTax,
//   newBalanceDue
// ) => dispatch => {
//   dispatch(updateData("MOVEDETAIL"));
//   AsyncStorage.getItem("access_token", (err, token) => {
//     AsyncStorage.getItem("company", (err, company) => {
//       updateMoveDetails(token, company, moveId, fieldsToUpdate, [])
//         .then(response => {
//           if (response.status === "ok") {
//             dispatch(
//               setStairChargeAmountSuccess(
//                 "MOVEDETAIL",
//                 stairChargeAmount,
//                 newMoveCost,
//                 newDiscount1Cost,
//                 newDiscount2Cost,
//                 newDiscount3Cost,
//                 newFuelCost,
//                 newInsuranceCost,
//                 newStairChargeCost,
//                 newTotalCost,
//                 hstTax,
//                 pstTax,
//                 newBalanceDue
//               )
//             );
//           } else {
//             dispatch(updateDataError("MOVEDETAIL", response.error));
//           }
//         })
//         .catch(err => {
//           dispatch(updateDataFailure("MOVEDETAIL"));
//         });
//     });
//   });
// };

// const updateStairChargeStair = (
//   moveId,
//   fieldsToUpdate,
//   stairChargeStair,
//   newMoveCost,
//   newDiscount1Cost,
//   newDiscount2Cost,
//   newDiscount3Cost,
//   newFuelCost,
//   newInsuranceCost,
//   newStairChargeCost,
//   newTotalCost,
//   hstTax,
//   pstTax,
//   newBalanceDue
// ) => dispatch => {
//   dispatch(updateData("MOVEDETAIL"));
//   AsyncStorage.getItem("access_token", (err, token) => {
//     AsyncStorage.getItem("company", (err, company) => {
//       updateMoveDetails(token, company, moveId, fieldsToUpdate, [])
//         .then(response => {
//           if (response.status === "ok") {
//             dispatch(
//               setStairChargeStairSuccess(
//                 "MOVEDETAIL",
//                 stairChargeStair,
//                 newMoveCost,
//                 newDiscount1Cost,
//                 newDiscount2Cost,
//                 newDiscount3Cost,
//                 newFuelCost,
//                 newInsuranceCost,
//                 newStairChargeCost,
//                 newTotalCost,
//                 hstTax,
//                 pstTax,
//                 newBalanceDue
//               )
//             );
//           } else {
//             dispatch(updateDataError("MOVEDETAIL", response.error));
//           }
//         })
//         .catch(err => {
//           dispatch(updateDataFailure("MOVEDETAIL"));
//         });
//     });
//   });
// };

// export {
//   updateStairChargeType,
//   updateStairChargeAmount,
//   updateStairChargeStair
// };
