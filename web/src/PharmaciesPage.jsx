import ModelGrid from "./ModelGrid.jsx";
import pharmacies from "./pharmacies.sample.json";
import NavigationBar from "./NavigationBar.jsx"
import { useEffect, useState } from "react";
import axios from "axios";
import PaginationComponent from "./PaginationComponent.jsx";

export default function PharmaciesPage() {
  const pharmacyLink = "/pharmacy"

  const [pharmacies, setPharmacies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [num_pages, setNumpages] = useState(1);
  const [page, setPage] = useState(1);


  const columns = [
    { render: (it) => <>Pharmacy Name: {it.pharmacy_name}</> },
    { render: (it) => <>Address: {it.pharmacy_address}</> },
    { render: (it) => <>Zip Code: {it.pharmacy_zip}</> },
    { render: (it) => <>County: {it.pharmacy_county}</> },
    { render: (it) => <>Delivers: {it.pharmacy_delivers}</> },
    { render: (it) => <>Medicaid: {it.pharmacy_medicaid}</> }
  ];

  useEffect(() => {
    async function fetchPharmacies() {
      try {
        const response = await axios.get(`https://www.myhealthmatters.me/api/pharmacies?page=${page}`);
        setPharmacies(response.data.pharmacies || []);
        setNumpages(response.data.num_pages)
        console.log(response)
      } catch (err) {
        setError(err.response?.data?.error || err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchPharmacies();
  }, [page]);

  return (
    <>
      <
        NavigationBar
      />

      <div className="bg-primary text-white py-4 mb-4 text-center rounded" style={{ marginTop: "30px" }}>
        <h1 className="mb-0">Pharmacies</h1>
        <p className="mb-0">Locate pharmacies that provide affordable prescriptions and convenient delivery options</p>
      </div>

      <ModelGrid
        title="Pharmacies"
        totalLabel="Pharmacies"
        items={pharmacies}
        columns={columns}
        instanceBasePath={pharmacyLink}
        note=""
      />

      <PaginationComponent
        currentPage={page}
        totalPages={num_pages}
        onPageChange={setPage}
      />

    </>
  );
}