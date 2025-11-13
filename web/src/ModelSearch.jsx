import ModelGrid from "./ModelGrid.jsx";
import "./ModelPages.css";
import NavigationBar from "./NavigationBar.jsx"
import PaginationComponent from "./PaginationComponent.jsx";
import { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function SearchResultsPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    
    const searchTerm = searchParams.get('q') || '';
    const type = searchParams.get('type') || 'clinics';

    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [numPages, setNumPages] = useState(1);
    const [total, setTotal] = useState(0);

    // Configuration for different model types
    const modelConfig = {
        clinics: {
            endpoint: `http://localhost:8080/api/clinics/search_clinics`,
            title: "Clinics",
            basePath: "/clinic",
            backPath: "/clinics",
            dataKey: "clinics",
            columns: [
                { render: (it) => <>Clinic Name: {it.name}</> },
                { render: (it) => <>City: {it.clinic_city}</> },
                { render: (it) => <>State: {it.clinic_state}</> },
                { render: (it) => <>Zip Code: {it.clinic_zip}</> },
                { render: (it) => <>License Type: {it.clinic_license_type}</> }
            ]
        },
        pharmacies: {
            endpoint: `http://localhost:8080/api/pharmacies/search_pharmacies`,
            title: "Pharmacies",
            basePath: "/pharmacy",
            backPath: "/pharmacies",
            dataKey: "pharmacies",
            columns: [
                { render: (it) => <>Pharmacy Name: {it.pharmacy_name}</> },
                { render: (it) => <>Address: {it.pharmacy_address}</> },
                { render: (it) => <>Zip Code: {it.pharmacy_zip}</> },
                { render: (it) => <>County: {it.pharmacy_county}</> },
                { render: (it) => <>Delivers: {it.pharmacy_delivers}</> },
                { render: (it) => <>Medicaid: {it.pharmacy_medicaid}</> }
            ]
        },
        services: {
            endpoint: `http://localhost:8080/api/services/search_services`,
            title: "Health Services",
            basePath: "/service",
            backPath: "/services",
            dataKey: "services",
            columns: [
                { render: (it) => <>Facility Name: {it.name}</> },
                { render: (it) => {
                    let address = "N/A";
                    try {
                        const parsed = JSON.parse(it.street_address);
                        const human = JSON.parse(parsed.human_address);
                        address = [human.address, human.city, human.state, human.zip].filter(Boolean).join(", ");
                    } catch (err) {
                        console.warn("Error parsing address:", err);
                    }
                    return <>Address: {address}</>;
                }},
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
                }},
                { render: (it) => <>Phone Number: {it.phone_number}</> }
            ]
        }
    };

    const config = modelConfig[type] || modelConfig.clinics;

    useEffect(() => {
        async function fetchResults() {
            if (!searchTerm) {
                setLoading(false);
                return;
            }

            setLoading(true);
            try {
                const response = await axios.get(config.endpoint, {
                    params: {
                        search_input: searchTerm,
                        page: page
                    }
                });
                const data = response.data[config.dataKey] || response.data || [];
                setResults(data);
                setNumPages(response.data.num_pages || 1);
                setTotal(response.data.total || 0);
                console.log(response);
            } catch (err) {
                setError(err.response?.data?.error || err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchResults();
    }, [searchTerm, type, page]);

    const handleGoBack = () => {
        navigate(config.backPath);
    };

    return (
        <>
            <NavigationBar />

            <div className="bg-primary text-white py-4 mb-4 text-center rounded" style={{ marginTop: "30px" }}>
                <h1 className="mb-0">Search Results: {config.title}</h1>
                <p className="mb-0">
                    {searchTerm ? `Showing ${results.length} of ${total} results for "${searchTerm}"` : 'Please enter a search term'}
                </p>
            </div>

            <div className="mb-3">
                <button className="btn btn-secondary" onClick={handleGoBack}>
                    ← Back to {config.title}
                </button>
            </div>

            {loading && <div className="text-center py-4">Loading...</div>}
            
            {error && (
                <div className="alert alert-danger" role="alert">
                    Error: {error}
                </div>
            )}

            {!loading && !error && results.length === 0 && searchTerm && (
                <div className="alert alert-info" role="alert">
                    No results found for "{searchTerm}"
                </div>
            )}

            {!loading && !error && results.length > 0 && (
                <>
                    <ModelGrid
                        title={config.title}
                        totalLabel={config.title}
                        items={results}
                        columns={config.columns}
                        instanceBasePath={config.basePath}
                        note=""
                        searchTerm={searchTerm}
                    />
                    
                    <PaginationComponent
                        currentPage={page}
                        totalPages={numPages}
                        onPageChange={setPage}
                    />
                </>
            )}
        </>
    );
}