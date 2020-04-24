import { combineReducers } from "redux";

import login from "./login";
import company from "./company";
import moveDetails from "./moveDetails";
import moves from "./moves";
import pastMoves from "./pastMoves";

export default combineReducers({
  login,
  company,
  moveDetails,
  moves,
  pastMoves
});
