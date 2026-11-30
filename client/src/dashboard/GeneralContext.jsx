import React, { useState } from "react";

import BuyActionWindow from "./BuyActionWindow";
import StockWindow from "./StockWindow";

const GeneralContext = React.createContext({
  openOrderWindow: (uid, mode, preset) => {},
  openStockWindow: (uid) => {},
});

export const GeneralContextProvider = (props) => {
  const [order, setOrder] = useState(null);
  const [stock, setStock] = useState(null);

  return (
    <GeneralContext.Provider
      value={{
        openOrderWindow: (uid, mode = "BUY", preset = {}) => {
          setStock(null);
          setOrder({ uid, mode, ...preset });
        },
        openStockWindow: (uid) => {
          setOrder(null);
          setStock(uid);
        },
      }}
    >
      {props.children}
      {order && (
        <BuyActionWindow key={`${order.uid}-${order.mode}`} {...order} onClose={() => setOrder(null)} />
      )}
      {stock && <StockWindow key={stock} uid={stock} onClose={() => setStock(null)} />}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
