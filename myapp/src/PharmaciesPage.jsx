import ModelGrid from "./ModelGrid.jsx";
import pharmacies from "./pharmacies.sample.json";
import NavigationBar from "./NavigationBar.jsx"

export default function PharmaciesPage() {
  const pharmacyLink = "/pharmacy"

  const columns = [
    { render: (it) => <>Address: {it.address}</> },
    { render: (it) => <>Open Now: {it.open_now ? "Yes" : "No"}</> },
    { render: (it) => <>24 Hours: {it.open_24h ? "Yes" : "No"}</> },
    { render: (it) => <>Immunizations: {it.offers_immunizations ? "Yes" : "No"}</> },
    { render: (it) => <>Low-Cost Generics: {it.low_cost_generics_program ? "Yes" : "No"}</> }
  ];

  return (
    <>
      <
        NavigationBar
      />

      <div className="bg-primary text-white py-4 mb-4 text-center rounded">
        <h1 className="mb-0">Pharmacies</h1>
        <p className="mb-0">Locate pharmacies that provide affordable prescriptions and convenient delivery options</p>
      </div>

      <ModelGrid
        title="Pharmacies"
        totalLabel="Pharmacies"
        items={pharmacies}
        columns={columns}
        instanceBasePath={pharmacyLink}
        note="links to instances not implemented yet"
      />

    </>
  );
}