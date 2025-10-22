import ModelGrid from "./ModelGrid.jsx";
// import services from "./services.sample.json";
import NavigationBar from "./NavigationBar.jsx"
import { useEffect, useState } from "react";
import axios from "axios";
import PaginationComponent from "./PaginationComponent.jsx";


export default function ServicesPage() {

    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [num_pages, setNumpages] = useState(1);
    const [page, setPage] = useState(1);

    const serviceLink = "/service"

    {/* 
        id: Mapped[int] = mapped_column(Integer, primary_key=True)
        facility_name: Mapped[str] = mapped_column(String(200))
        street_address: Mapped[dict] = mapped_column(JSON)
        zip_code: Mapped[str] = mapped_column(String(20))
        hours: Mapped[str] = mapped_column(String(450))
        website: Mapped[str] = mapped_column(String(255))
        phone_number: Mapped[str] = mapped_column(String(50)) 
    */}

    const columns = [
        { render: (it) => <>Facility Name: {it.name}</> },
        { render: (it) => {
            let address = "N/A";
            try {
                const parsed = JSON.parse(it.street_address); // parse street_address json
                const human = JSON.parse(parsed.human_address); // parse human_address json
                address = [human.address, human.city, human.state, human.zip].filter(Boolean).join(", ");
            } catch (err) {
                console.warn("Error parsing address:", err);
            }
            return <>Address: {address}</>;
          },
        },
        { render: (it) => <>Zip Code: {it.zip_code}</> },
        { render: (it) => <>Hours: {it.hours}</> },
        { render: (it) => {
            let url = null;
            try {
                const parsed = JSON.parse(it.website);
                url = parsed.url;
            } catch (err) {
                console.warn("Error parsing website:", err);
                url = it.website;
            }
            return url && url !== "No website available" ? <>Website: <a href={url} target="_blank" rel="noopener noreferrer">{url}</a></> : <>Website: N/A</>;
          }
        },
        { render: (it) => <>Phone Number: {it.phone_number}</> },
    ];


    useEffect(() => {
        async function fetchServices() {
            try {
                const response = await axios.get(`https://www.myhealthmatters.me/api/services?page=${page}`);
                setServices(response.data.health_services || []);
                setNumpages(response.data.num_pages)
                console.log(response)
            } catch (err) {
                setError(err.response?.data?.error || err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchServices();
    }, [page]);

    return (
        <>
            <
                NavigationBar
            />

            <div className="bg-primary text-white py-4 mb-4 text-center rounded" style={{ marginTop: "30px" }}>
                <h1 className="mb-0">Health Services</h1>
                <p className="mb-0">Discover community health programs and services tailored to your needs</p>
            </div>

            {loading && <p className="text-center">Loading...</p>}
            {error && <p className="text-center text-danger">{error}</p>}

            {!loading && !error && (
                <ModelGrid
                    title="Health Services"
                    totalLabel="Health Services"
                    items={services}
                    columns={columns}
                    instanceBasePath={serviceLink}
                    note=""
                />
            )}

                <PaginationComponent
                    currentPage={page}
                    totalPages={num_pages}
                    onPageChange={setPage}
                />


        </>
    );
}