
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './Components/Layout/Layout'
import Home from './Components/Home/Home';
import Blog from './Components/Blog/Blog';
import About from './Components/About/About';
import Notfound from './Components/Notfound/Notfound';
import Blogdetails from './Components/BlogDetails/BlogDetails';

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
], { basename: "/Adasa" })


function App() {





  return (
    <>

      <RouterProvider router={router} />

    </>
  )
}

export default App
