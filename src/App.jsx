import './styles/app.scss'
import { Outlet, useNavigation } from 'react-router-dom'
import Header from './components/header/Header.jsx'
import Footer from './components/footer/Footer.jsx'
import Spinner from './components/spinner/Spinner.jsx'

function App() {
  const navigation = useNavigation();

  return (
    <>
      <div className="container">
        <Header />
        {navigation.state === 'loading' ? <Spinner /> : <Outlet />}
      </div>
      <Footer />
    </>
  )
}

export default App
