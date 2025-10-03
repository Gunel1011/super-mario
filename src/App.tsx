import { Provider } from "react-redux";
import MarioLevelRouter from "./Route/MarioLevelRouter";
import { store } from "./redux/Store";


const App = () => {
  return (
    <Provider store={store}>
      <MarioLevelRouter />
    </Provider>
  );
};

export default App;
