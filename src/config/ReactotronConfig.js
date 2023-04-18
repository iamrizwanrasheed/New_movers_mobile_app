import Reactotron from "reactotron-react-native";
import { reactotronRedux } from "reactotron-redux";
import reactotronSaga from "reactotron-redux-saga";
import { NativeModules } from "react-native";
import url from "url";
import AsyncStorage from "@react-native-async-storage/async-storage";
// import { AsyncStorage } from "react-native";

const { hostname } = url.parse(NativeModules.SourceCode.scriptURL);

// eslint-disable-next-line no-undef
if (__DEV__) {
  const tron = Reactotron.configure({ host: hostname, name: "bookamove" }) // change for your ip
    .setAsyncStorageHandler(AsyncStorage)
    .useReactNative()
    .use(reactotronRedux())
    .use(reactotronSaga())
    .connect();

  tron.clear();

  // eslint-disable-next-line no-console
  console.tron = tron;
}
