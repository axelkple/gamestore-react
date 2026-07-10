import { ACTION_TYPES } from "../actions/dGame";
const initialState = {
    list: []

}

export const dGame = (state = initialState, action) => {


    switch (action.type) {
        case ACTION_TYPES.FETCH_ALL:
            return {
                ...state,
                list: [...action.payload]
            }

        case ACTION_TYPES.CREATE:
            return {
                ...state,
                list: [...state.list, action.payload]
            }

        case ACTION_TYPES.UPDATE:
            return {
                ...state,
                list: state.list.map(game =>
                    game.id === action.payload.id
                        ? { ...game, ...action.payload }
                        : game
                )
            };

        case ACTION_TYPES.DELETE:
            return {
                ...state,
                list: state.list.filter(game => game.id !== action.payload)
            };


        default:
            return state;
    }
}
