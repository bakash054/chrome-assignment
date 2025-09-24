import './App.css'
import ChromeGallery from './components/ChromeGallery'
import ChromeQr from './components/ChromeQr'
import Header from './components/Header'
import Home from './components/Home'
import ChromeStickyNavbar from './components/ChromeStickyNavbar'
import DownloadChrome from './components/DownloadChrome'
import Updates from './components/Updates'
import Yours from './components/Yours'
import Safe from './components/Safe'
import Fast from './components/Fast'
import ByGoogle from './components/ByGoogle'
import FaqSection from './components/FaqSection'
import ChromeFooter from './components/Footer'
import DownloadBrowser from './components/DownloadBrowser'

function App() {
  
  return (
    <>
      <Header/>
      <Home/>
      <ChromeStickyNavbar/>
      <DownloadChrome />
      <ChromeGallery/>
      <Updates/>
      <Yours/>
      <Safe/>
      <Fast/>
      <ByGoogle/> 
      <ChromeQr/>
      <FaqSection/>
      <DownloadBrowser/>
      <ChromeFooter/>
    </>
  )
}

export default App
