import Reactotron from "reactotron-react-native";
import { reactotronRedux } from "reactotron-redux";
import reactotronSaga from "reactotron-redux-saga";
import { NativeModules, AsyncStorage } from "react-native";
import url from "url";

const { hostname } = url.parse(NativeModules.SourceCode.scriptURL);

// eslint-disable-next-line no-undef
if (__DEV__) {
  const tron = Reactotron.configure({ host: hostname }) // change for your ip
    .setAsyncStorageHandler(AsyncStorage)
    .configure({
      name: "Bookamovers"
    })
    .useReactNative()
    .use(reactotronRedux())
    .use(reactotronSaga())
    .connect();

  tron.clear();

  // eslint-disable-next-line no-console
  console.tron = tron;
}
