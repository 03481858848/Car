import Layout from "./components/Layout/Layout";
import SignUpPage from "./pages/SignUpPage";
import {RouterProvider,createBrowserRouter} from 'react-router-dom';





function App() {
  const rout=createBrowserRouter([{
   path:"/",
   element:<SignUpPage/>

  }])
  return <Layout />;
  
}

export default App;
