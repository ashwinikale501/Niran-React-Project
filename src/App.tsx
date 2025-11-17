import 'primereact/resources/themes/lara-light-blue/theme.css';   // Theme
import 'primereact/resources/primereact.min.css';                 // Core CSS
import 'primeicons/primeicons.css';                               // Icons
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Menubar from'./Components/Menubar'
import Homepage from './pages/Homepage';
import Footer from'./Components/Footer'
import Aboutuspage from './pages/Aboutuspage';

import Productspage from './pages/Productpage';
import Industriespage from './pages/Industriespage';
import ContactUs from './pages/ContactUs';
import Careerpage from './pages/Careerpage';
import Resourcespage from'./pages/Resourcespage';
import ProductDetailingpage from './pages/ProductDetailingpage';
import Blogpage from './pages/Blogpage';
import Blogdetailspage from './pages/Blogdetailspage';
import Indusstriesdetails from './pages/Indusstriesdetails';
import Topbar from'./Components/Topbar'
import ProductDetailingPage from './pages/ProductDetailingpage';
import Productdetailspage1 from './pages/Productdetailspage1'


const App = () => {


  return (
    <div>
      

      <Router>
            <Topbar/>
        <Menubar/> 
   
        <Routes>


         <Route path="/" element={<Homepage />} />
     
        <Route path="/about" element={<Aboutuspage />} />
        <Route path="/products" element={<Productspage />} />
        <Route path="/products/:productId" element={<ProductDetailingPage />} />
        <Route path="/products/:slug" element={<Productdetailspage1 />} />

        <Route path="/industries" element={<Industriespage />} />
        <Route path="/industries/:industryId" element={<Indusstriesdetails />} />
        <Route path="/resources" element={<Resourcespage />} />
        <Route path="/blogs" element={<Blogpage />} />
        <Route path="/blogs/:slug" element={<Blogdetailspage />} />
        <Route path="/career" element={< Careerpage/>} /> 
        <Route path="/contact" element={<ContactUs />} />
      
        </Routes>
      <Footer/>

</Router>


</div>
  )
}

export default App
