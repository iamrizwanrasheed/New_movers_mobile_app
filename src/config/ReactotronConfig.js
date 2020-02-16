import Reactotron from "reactotron-react-native";
import { reactotronRedux } from "reactotron-redux";
import reactotronReduxSaga from "reactotron-redux-saga";

// eslint-disable-next-line no-undef
if (__DEV__) {
  const tron = Reactotron.configure({ host: "0.0.0.0" }) // change for your ip
    .setAsyncStorageHandler(AsyncStorage)
    .configure({
      name: "Bookamovers"
    })
    .useReactNative()
    .use(reactotronRedux())
    .use(reactotronReduxSaga)
    .connect();

  tron.clear();

  // eslint-disable-next-line no-console
  console.tron = tron;
}
