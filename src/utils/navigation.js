import { NavigationActions } from "@react-navigation/native";
import * as RootNavigation from "../nav/RootNavigation";
import { bookDetails } from "../api/index";

const config = {};
export function setNavigator(nav) {
  if (nav) {
    config.navigator = nav;
  }
}
export function navigate(routeName, params) {
  if (config.navigator && routeName) {
    const action = NavigationActions.navigate({ routeName, params });
    config.navigator.dispatch(action);
  }
}
export function goBack() {
  if (config.navigator) {
    const action = NavigationActions.back({});
    config.navigator.dispatch(action);
  }
}

export async function handleNotificationPress(notification) {
  // fetch notification & get id from their body

  const notificationType = "displayMoveDetails";
  if (notificationType === "displayMoveDetails") {
    try {
      bookDetails("alitestmoving", 21290)
        .then(resp => {
          if (resp.status === "ok") {
            const { data } = resp;
            RootNavigation.navigate("MoveDetail", {
              clientName: data.clientName,
              color: "#fbbc05",
              contractName: data.contractName,
              id: data.id,
              invoiceAccepted: data.invoiceAccepted,
              invoiceSent: data.invoiceSent,
              isStart: data.isStart,
              isStop: data.isStop,
              moveTime: data.moveTime,
              payment: data.payment,
              received: data.received,
              stage: data.stage,
              subStage: data.subStage,
              unconfirmed: data.unconfirmed
            });
          }
        })
        .catch(e => {
          console.log(e);
        });
    } catch (error) {
      console.log(error);
    }
  }
}
