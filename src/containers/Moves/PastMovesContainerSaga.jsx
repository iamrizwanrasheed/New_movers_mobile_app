import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Creators as pastMovesActions } from "../../store/ducks/pastMoves";
import MovesScreen from "../../screens/Moves/MovesScreen/forSaga";

function MovesContainer() {
  const { pastMoves } = useSelector(state => state);
  const dispatch = useDispatch();

  return (
    <MovesScreen
      moves={pastMoves}
      fetchMyMoves={pastMovesActions.past_moves_request}
      dispatch={dispatch}
    />
  );
}

MovesContainer.navigationOptions = () => ({
  headerShown: false
});

export default MovesContainer;
