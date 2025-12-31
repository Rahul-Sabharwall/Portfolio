import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Background from "./Components/Background";
import Layout from "./Components/Layout";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Background />
        <Layout />
      </>
    )
  },
  
]);

function App() {
  return <RouterProvider router={router} />;  
}

export default App;
