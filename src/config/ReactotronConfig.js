import Reactotron from "reactotron-react-native";
import { reactotronRedux } from "reactotron-redux";
import reactotronReduxSaga from "reactotron-redux-saga";

// eslint-disable-next-line no-undef
if (__DEV__) {
  const tron = Reactotron.configure({ host: "192.168.43.129" }) // change for your ip
    .useReactNative()
    .use(reactotronRedux())
    .use(reactotronReduxSaga)
    .connect();

  tron.clear();

  // eslint-disable-next-line no-console
  console.tron = tron;
}
