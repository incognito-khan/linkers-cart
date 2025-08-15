// "use client";

// import { Provider } from "react-redux";
// import store from "@/store";

// export function AppProvider({ children }) {
//   return <Provider store={store}>{children}</Provider>;
// }
"use client";

import { Provider } from "react-redux";
import store, { persistor } from "@/store";
import { PersistGate } from "redux-persist/integration/react";

export function AppProvider({ children }) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
}
