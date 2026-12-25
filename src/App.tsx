import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { EnquiryProvider } from './lib/enquiry';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Tools from './pages/Tools';
import Industries from './pages/Industries';
import Customers from './pages/Customers';
import About from './pages/About';
import Contact from './pages/Contact';
import Catalogue from './pages/Catalogue';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <EnquiryProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:slug" element={<ProductDetail />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </EnquiryProvider>
  );
}