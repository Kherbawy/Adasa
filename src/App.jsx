
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './Components/Layout/Layout'
import Home from './Components/Home/Home';
import Blog from './Components/Blog/Blog';
import About from './Components/About/About';
import Notfound from './Components/Notfound/Notfound';
import Blogdetails from './Components/Blogdetails/Blogdetails';

const router = createBrowserRouter([
  {
    path: "", element: <Layout />, children: [
      { index: true, element: <Home /> },
      { path: "blog", element: <Blog /> },
      { path: "blog/:slug", element: <Blogdetails /> },
      { path: "about", element: <About /> },
      { path: "*", element: <Notfound /> }
    ]
  }
])


function App() {





  return (
    <>

      <RouterProvider router={router} />

    </>
  )
}

export default App
