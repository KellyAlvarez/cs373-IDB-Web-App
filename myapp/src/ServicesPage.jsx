import ModelGrid from "./ModelGrid.jsx";
import services from "./services.sample.json";
import NavigationBar from "./NavigationBar.jsx"

export default function ServicesPage() {

    const serviceLink = "/service"

    const columns = [
        { render: (it) => <>Category: {it.category}</> },
        { render: (it) => <>Eligibility: {it.eligibility}</> },
        { render: (it) => <>Cost Level: {it.cost_level}</> },
        { render: (it) => <>Telehealth: {it.telehealth_supported ? "Yes" : "No"}</> },
        { render: () => <>Related models will be linked later</> }
    ];

    return (
        <>
            <
                NavigationBar
            />

            <div className="bg-primary text-white py-4 mb-4 text-center rounded">
                <h1 className="mb-0">Health Services</h1>
                <p className="mb-0">Discover community health programs and services tailored to your needs</p>
            </div>

            <ModelGrid
                title="Health Services"
                totalLabel="Health Services"
                items={services}
                columns={columns}
                instanceBasePath={serviceLink}
                note="Links to clinics/pharmacies will be wired later."
            />

        </>
    );
}