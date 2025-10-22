import ModelGrid from "./ModelGrid.jsx";
import clinics from "./clinics.sample.json";
import "./ModelPages.css";
import NavigationBar from "./NavigationBar.jsx"
import { useEffect, useState } from "react";
import axios from "axios";
import PaginationComponent from "./PaginationComponent.jsx";

export default function ClinicsPage() {
    const clinicLink = "/clinic"

    const [clinics, setClinics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [num_pages, setNumpages] = useState(1);
    const [page, setPage] = useState(1);

    // name: Mapped[str] = mapped_column(String(200), nullable=False)
    // city: Mapped[str] = mapped_column(String(80))
    // state: Mapped[str] = mapped_column(String(2))
    // zip: Mapped[str] = mapped_column(String(10))
    // license_type: Mapped[str] = mapped_column(String(10))

    const columns = [
        { render: (it) => <>Clinic Name: {it.name}</> },
        { render: (it) => <>City: {it.clinic_city}</> },
        { render: (it) => <>State: {it.clinic_state}</> },
        { render: (it) => <>Zip Code: {it.clinic_zip}</> },
        { render: (it) => <>License Type: {it.clinic_license_type}</> }
    ];

    useEffect(() => {
        async function fetchClinics() {
            try {
                const response = await axios.get(`https://www.myhealthmatters.me/api/clinics?page=${page}`);
                setClinics(response.data.clinics || []);
                setNumpages(response.data.num_pages)
                console.log(response)
            } catch (err) {
                setError(err.response?.data?.error || err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchClinics();
    }, [page]);

    return (
        <>
            <
                NavigationBar
            />

            <div className="bg-primary text-white py-4 mb-4 text-center rounded" style={{ marginTop: "30px" }}>
                <h1 className="mb-0">Clinics</h1>
                <p className="mb-0">Find nearby low-cost clinics offering primary care and specialist appointments</p>
            </div>

            <ModelGrid
                title="Clinics"
                totalLabel="Clinics"
                items={clinics}
                columns={columns}
                instanceBasePath={clinicLink}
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

