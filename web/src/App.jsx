import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import Home from './Home.jsx'
import About from './About.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import ClinicsPage from './ClinicsPage.jsx'
import ServicesPage from './ServicesPage.jsx'
import PharmaciesPage from './PharmaciesPage.jsx'
import HealthServiceInstance1 from './InstancePages/HealthServiceInstance1.jsx';
import ClinicInstance1 from './InstancePages/ClinicInstance1.jsx';
import PharmacyInstance1 from './InstancePages/PharmacyInstance1.jsx'
import Search from './Search.jsx'
import ModelSearch from './ModelSearch.jsx'

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/clinics" element={<ClinicsPage />}></Route>
          <Route path="/pharmacies" element={<PharmaciesPage />}></Route>
          <Route path="/services" element={<ServicesPage />}></Route>
          <Route path="/search" element={<Search />} />
          <Route path="/service/:id" element={<HealthServiceInstance1 />} />
          <Route path="/clinic/:id" element={<ClinicInstance1 />} />
          <Route path="/pharmacy/:id" element={<PharmacyInstance1 />} />
          <Route path="/searchmodel" element={<ModelSearch />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
