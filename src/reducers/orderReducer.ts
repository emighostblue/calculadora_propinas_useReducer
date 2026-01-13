import type { MenuItem, OrderItem } from "../types/index.ts"
import { menuItems } from "../data/db.ts"

export type OrderActions =
    {type: "add-item", payload: {item: MenuItem}} |
    {type: "remove-item", payload: {id: MenuItem["id"]}} |
    {type: "place-order"} |
    {type: "set-tip", payload: {tip: number}} 

export type OrderState = {
    order: OrderItem[]
    tip: number
    menuItems: MenuItem[]
}

const localStorageOrder = (): OrderItem[] => {
    const order = localStorage.getItem("order")
    return order ? JSON.parse(order) : []
}
const localStorageTip = (): OrderState["tip"] => {
    const tip = localStorage.getItem("tip")
    return tip ? JSON.parse(tip) : 0
}

export const initialState = (): OrderState => {
    return {
        order: localStorageOrder(),
        tip: localStorageTip(),
        menuItems
    }
}

export const orderReducer = (
    state: OrderState = initialState(),
    action: OrderActions
): OrderState => {

    switch(action.type){
        case "add-item": {
            console.table(action.payload.item)

            const itemExist = state.order.findIndex(i => i.id === action.payload.item.id)
            let updatedOrder: OrderItem[] = []

            if(itemExist === -1) {
                // Item doesn't exist
                updatedOrder = [...state.order, {...action.payload.item, quantity: 1}]
            }
            else {
                // Item exists
                updatedOrder = state.order.map(order => 
                    order.id === action.payload.item.id ? {...order, quantity: order.quantity + 1 } : order
                )
            }

            return {
                ...state,
                order: updatedOrder
            }
        }
        case "remove-item": {
            const updatedOrder = state.order.filter(order => order.id !== action.payload.id)
            return {
                ...state,
                order: updatedOrder
            }
        }
        case "place-order": {
            return {
                order: [],
                tip: 0,
                menuItems
            }
        }
        case "set-tip": {
            console.log("setting tip from reducer")
            return {
                ...state,
                tip: action.payload.tip

            }
        }
        default: {
            return {...state}
        }
    }

}

