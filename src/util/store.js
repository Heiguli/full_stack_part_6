import { create } from 'zustand'

export const useCounterStore = create(set => ({
    values: {
        goodCounter: 0,
        neutralCounter: 0,
        badCounter: 0,
    },
    actions : {
        incrementGood: () => set(state => ({ 
            values: {...state.values, goodCounter: state.values.goodCounter + 1 }})),
        incrementNeutral: () => set(state => 
            ({ values: {...state.values, neutralCounter: state.values.neutralCounter + 1 }})),
        incrementBad: () => set(state => 
            ({values: {...state.values, badCounter: state.values.badCounter + 1}})),
    }
}))