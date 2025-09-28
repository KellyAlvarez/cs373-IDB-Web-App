import ModelGrid from "./ModelGrid.jsx";
import clinics from "./clinics.sample.json";
import "./ModelPages.css";
import NavigationBar from "./NavigationBar.jsx"

export default function ClinicsPage() {
    const clinicLink = "/clinic"
    
    const columns = [
        { render: (it) => <>Address: {it.address}</> },
        { render: (it) => <>Accepts Uninsured: {it.accepts_uninsured ? "Yes" : "No"}</> },
        { render: (it) => <>Accepts Medicaid: {it.accepts_medicaid ? "Yes" : "No"}</> },
        { render: (it) => <>Hours: {it.hours}</> },
        { render: (it) => <>Services Offered: {it.services_count}</> }
    ];

    return (
        <>
            <
                NavigationBar
            />

            <div className="bg-primary text-white py-4 mb-4 text-center rounded">
                <h1 className="mb-0">Clinics</h1>
                <p className="mb-0">Find nearby low-cost clinics offering primary care and specialist appointments</p>
            </div>

            <ModelGrid
                title="Clinics"
                totalLabel="Clinics"
                items={clinics}
                columns={columns}
                instanceBasePath={clinicLink}
                note="Filtering/sorting will be added in Phase III."
            />

        </>
    );


}

