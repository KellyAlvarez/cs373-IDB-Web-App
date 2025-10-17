import ModelGrid from "./ModelGrid.jsx";
// import services from "./services.sample.json";
import NavigationBar from "./NavigationBar.jsx"
import { useEffect, useState } from "react";
import axios from "axios";


export default function ServicesPage() {

    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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
        { render: (it) => <>Facility Name: {it.facility_name}</> },
        { render: (it) => {
            let addr = "No address available";
            if (it.street_address && it.street_address.human_address) {
                try {
                    const parsed = JSON.parse(it.street_address.human_address);
                    const { address, city, state, zip } = parsed;
                    addr = [address, city, state, zip].filter(Boolean).join(", ");
                } catch (err) {
                    console.warn("Error parsing address:", err);
                    addr = it.street_address.human_address;
                }
            }
            return <>Street Address: {addr}</>;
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
                const response = await axios.get("http://localhost:8080/services/");
                setServices(response.data);
            } catch (err) {
                setError(err.response?.data?.error || err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchServices();
    }, []);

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
        </>
    );
}