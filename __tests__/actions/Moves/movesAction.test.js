/**
 * This config is needed, otherwise throws error
 * @jest-environment jsdom
 */

import configureStore from "redux-mock-store";

// Actions to be tested
import * as movesAction from "../../../src/actions/Moves/movesAction";

const mockStore = configureStore();
const store = mockStore();

describe("moves_action", () => {
    beforeEach(() => {
        // Runs before each test in the suite
        store.clearActions();
    });
    test("getData", () => {
        store.dispatch(movesAction.getData("MOVES"));
        const expectedAction = [{
            type: 'FETCHING_DATA',
            item: 'MOVES'
        }]
        expect(store.getActions()).toEqual(expectedAction)
        // expect(store.getActions()).toMatchSnapshot();
    });
    test("getDataSuccess", () => {
        const expectedAction = [{
            type: 'FETCHING_DATA_SUCCESS',
            item: 'MOVES',
            data: 'ok',
            firstTodayIndex: undefined
        }]
        store.dispatch(movesAction.getDataSuccess("MOVES", "ok"));
        expect(store.getActions()).toEqual(expectedAction)
        // expect(store.getActions()).toMatchSnapshot();
    });
    test("getDataError", () => {
        const expectedAction = [{
            type: 'FETCHING_DATA_ERROR',
            item: 'MOVES',
            error: 'Failed to fetch'
        }]
        store.dispatch(movesAction.getDataError("MOVES", "Failed to fetch"));
        expect(store.getActions()).toEqual(expectedAction)
        // expect(store.getActions()).toMatchSnapshot();
    });
    test("getDataFailure", () => {
        const expectedAction = [{
            type: 'FETCHING_DATA_FAILURE',
            item: 'MOVES',
        }]
        store.dispatch(movesAction.getDataFailure("MOVES", 'Failed to fetch'));
        expect(store.getActions()).toEqual(expectedAction)
        // expect(store.getActions()).toMatchSnapshot();
    });
});
