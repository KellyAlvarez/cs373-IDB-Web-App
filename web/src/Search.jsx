import ModelGrid from "./ModelGrid.jsx";
import "./ModelPages.css";
import NavigationBar from "./NavigationBar.jsx"
import PaginationComponent from "./PaginationComponent.jsx";
import { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";

export default function SearchResultsPage() {
    const [searchParams] = useSearchParams();
    
    const searchTerm = searchParams.get('q') || '';

    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [numPages, setNumPages] = useState(1);
    const [total, setTotal] = useState(0);

    // Universal columns that work for all types
    const columns = [
        { render: (it) => {
            // Display name based on type
            const name = it.name || it.pharmacy_name || it.facility_name;
            const label = it.type === 'clinic' ? 'Clinic Name' : 
                         it.type === 'pharmacy' ? 'Pharmacy Name' : 
                         'Facility Name';
            return <>{label}: {name}</>;
        }},
        { render: (it) => {
            // Display address based on type
            if (it.type === 'service') {
                let address = "N/A";
                try {
                    const parsed = JSON.parse(it.street_address);
                    const human = JSON.parse(parsed.human_address);
                    address = [human.address, human.city, human.state, human.zip].filter(Boolean).join(", ");
                } catch (err) {
                    console.warn("Error parsing address:", err);
                }
                return <>Address: {address}</>;
            }
            if (it.type === 'clinic') {
                return <>Location: {it.clinic_city}, {it.clinic_state}</>;
            }
            if (it.type === 'pharmacy') {
                return <>Address: {it.pharmacy_address}</>;
            }
        }},
        { render: (it) => {
            // Display zip code
            const zip = it.clinic_zip || it.pharmacy_zip || it.zip_code;
            return <>Zip Code: {zip}</>;
        }},
        { render: (it) => {
            // Display type-specific info
            if (it.type === 'clinic') {
                return <>License Type: {it.clinic_license_type}</>;
            }
            if (it.type === 'pharmacy') {
                return <>Delivers: {it.pharmacy_delivers} | Medicaid: {it.pharmacy_medicaid}</>;
            }
            if (it.type === 'service') {
                return <>Hours: {it.hours}</>;
            }
        }},
        { render: (it) => {
            // Display additional info
            if (it.type === 'pharmacy') {
                return <>County: {it.pharmacy_county}</>;
            }
            if (it.type === 'service') {
                let url = null;
                try {
                    const parsed = JSON.parse(it.website);
                    url = parsed.url;
                } catch (err) {
                    console.warn("Error parsing website:", err);
                    url = it.website;
                }
                return url && url !== "No website available" ? 
                    <>Website: <a href={url} target="_blank" rel="noopener noreferrer">{url}</a></> : 
                    <>Phone: {it.phone_number}</>;
            }
            if (it.type === 'clinic') {
                return <>State: {it.clinic_state}</>;
            }
        }}
    ];

    useEffect(() => {
        async function fetchResults() {
            if (!searchTerm) {
                setLoading(false);
                return;
            }

            setLoading(true);
            try {
                const response = await axios.get(`http://localhost:8080/api/search_api/search?search_by=${encodeURIComponent(searchTerm)}&page=${page}`);
                
                // Combine all results with type tags and appropriate base paths
                const services = (response.data.services || []).map(s => ({
                    ...s,
                    type: 'service',
                    basePath: '/service'
                }));
                
                const clinics = (response.data.clinics || []).map(c => ({
                    ...c,
                    type: 'clinic',
                    basePath: '/clinic'
                }));
                
                const pharmacies = (response.data.pharmacies || []).map(p => ({
                    ...p,
                    type: 'pharmacy',
                    basePath: '/pharmacy'
                }));

                // Combine all results
                const allResults = [...services, ...clinics, ...pharmacies];
                
                setResults(allResults);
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
    }, [searchTerm, page]);

    return (
        <>
            <NavigationBar />

            <div className="bg-primary text-white py-4 mb-4 text-center rounded" style={{ marginTop: "30px" }}>
                <h1 className="mb-0">Search Results</h1>
                <p className="mb-0">
                    {searchTerm ? `Showing ${results.length} of ${total} results for "${searchTerm}"` : 'Please enter a search term'}
                </p>
            </div>

            {loading && <div className="text-center py-4">Loading...</div>}
            
            {error && (
                <div className="alert alert-danger" role="alert">
                    Error: {error}
                </div>
            )}

            {!loading && !error && total === 0 && searchTerm && (
                <div className="alert alert-info" role="alert">
                    No results found for "{searchTerm}"
                </div>
            )}

            {!loading && !error && results.length > 0 && (
                <ModelGrid
                    title="All Results"
                    totalLabel="Results"
                    items={results}
                    columns={columns}
                    instanceBasePath=""
                    note=""
                    searchTerm={searchTerm}
                    useDynamicPath={true}
                />
            )}

            {!loading && !error && total > 0 && (
                <PaginationComponent
                    currentPage={page}
                    totalPages={numPages}
                    onPageChange={setPage}
                />
            )}
        </>
    );
}