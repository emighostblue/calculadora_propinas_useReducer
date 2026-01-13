import { useReducer, useEffect } from "react"
import MenuItem from "./components/MenuItem"
import OrderContents from "./components/OrderContents"
import OrderTotals from "./components/OrderTotals"
import TipPercentageForm from "./components/TipPercentageForm"
import { initialState, orderReducer } from "./reducers/orderReducer.ts"

function App() {

  const [state, dispatch] = useReducer(orderReducer, undefined, initialState)

  useEffect(() => {
    localStorage.setItem("tip", JSON.stringify(state.tip))
    localStorage.setItem("order", JSON.stringify(state.order))
  }, [state.order, state.tip])
  return (
    <>
        <header className=" bg-teal-400 py-5">
          <h1 className="text-center text-4xl font-black">Calculadora de Propinas y Consumo</h1>
        </header>

        <main className=" max-w-7xl mx-auto py-20 grid md:grid-cols-2">
          <div className='p-5'>
            <h2 className='font-black text-4xl'>Menú</h2>

            <div className='mt-10 space-y-3'>
              {state.menuItems.map(item => (
                <MenuItem 
                  key={item.id}
                  item={item}
                  dispatch={dispatch}
                />
              ))}
            </div>
          </div>

          <div className="border border-dashed border-slate-300 p-5 rounded-lg space-y-10">
            {state.order.length ? (
              <>
                  <OrderContents
                    order={state.order}
                    dispatch={dispatch}
                  />
                  <TipPercentageForm
                    tip={state.tip}
                    dispatch= {dispatch} 
                  />
                  <OrderTotals 
                    order={state.order}
                    tip={state.tip}
                    dispatch={dispatch}
                  />
              </>
            ) : (
              <p className="text-center">La orden esta vacia</p>
            )}
 

          </div>
        </main>

    </>
  )
}

export default App
