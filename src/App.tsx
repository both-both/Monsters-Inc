import { Header } from "./components/layout/Header/Header";
import { Footer } from "./components/layout/Footer/Footer";
import { Main } from "./components/layout/Main/Main";
import { AppRouter } from "./router/AppRouter";

function App() {
  return (
    <>
      <Header />
      <Main>
        <AppRouter />
      </Main>
      <Footer />
    </>
  );
}

export default App;
