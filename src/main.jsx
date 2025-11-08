
import './index.css'

import React, { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router";
import Root from './Components/Root/Root';
import Home from './Components/Home/Home';
import Hero from './Components/Home/Hero';
import AboutSection from './Components/About/AboutSection';
import MainContact from './Components/Contact/MainContact';
import MainBlogsSection from './Components/Blogs/MainBlogsSection';
import MainProject from './Components/Projects/MainProject';

const router = createBrowserRouter([
  {
    path: "/",
    element:<Root></Root>,
   children:[
    {
      index:true,
      element:<Home></Home>,
    },
    {
      path:'home',
      element:<Home></Home>,
    },
    {
      path:'about',
      element:<AboutSection></AboutSection>,
    },
    {
      path:'contact',
      element:<MainContact></MainContact>,
    },
    {
      path:'projects',
      element:<MainProject></MainProject>,
    },
    {
      path:'blogs',
      element:<MainBlogsSection></MainBlogsSection>,
    },
   ]
  },
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
<StrictMode>
    <RouterProvider router={router} />
</StrictMode>
);
