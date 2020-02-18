import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Creators as movesActions } from "../../store/ducks/moves";
import MovesScreen from "../../screens/Moves/MovesScreen/forSaga";

function MovesContainer() {
  const { moves } = useSelector(state => state);
  const dispath = useDispatch();

  return (
    <MovesScreen
      moves={moves}
      fetchMyMoves={movesActions.moves_request}
      dispath={dispath}
    />
  );
}

MovesContainer.navigationOptions = () => ({
  headerShown: false
});

export default MovesContainer;
