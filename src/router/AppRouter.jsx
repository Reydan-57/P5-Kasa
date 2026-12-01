import { createBrowserRouter } from 'react-router-dom'
import App from '../App.jsx'
import Home from '../pages/Home.jsx'
import About from '../pages/about/About.jsx'
import NotFound from '../pages/not_found/NotFound.jsx'
import Accommodation from '../pages/accommodation/Accommodation.jsx'
import accommodationLoader from '../loaders/accommodationLoader.js'

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                index: true,
                loader: accommodationLoader,
                element: <Home />
            },
            {
                path: 'about',
                element: <About />
            },
            {
                path: 'accommodation/:id',
                element: <Accommodation />
            },
            {
                path: '*',
                element: <NotFound />
            }
        ]
    },
])

export default router