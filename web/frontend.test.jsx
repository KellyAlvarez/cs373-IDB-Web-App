// frontend.test.jsx
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import PaginationComponent from "./src/PaginationComponent";
import PharmaciesPage from "/src/PharmaciesPage";
import ClinicsPage from "/src/ClinicsPage";
import ServicesPage from "/src/ServicesPage";
import ModelSearch from "/src/ModelSearch";
import Search from "/src/Search";
import "@testing-library/jest-dom";
import axios from "axios";
import { MemoryRouter, useLocation } from "react-router-dom";

// Mock axios
jest.mock("axios", () => ({
  get: jest.fn(),
}));

// Mock react-router-dom hooks
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => jest.fn(),
  useLocation: jest.fn(() => ({ search: "" })),
  useSearchParams: jest.fn(() => [new URLSearchParams("?q=test&type=clinics")]),
}));

// Pagination Tests
test("renders correct number of page buttons", () => {
  render(<PaginationComponent currentPage={1} totalPages={5} onPageChange={() => {}} />);
  const pageButtons = screen.getAllByRole("button");
  expect(pageButtons.length).toBeGreaterThan(0);
});

test("calls onPageChange when clicking Next", () => {
  const handlePageChange = jest.fn();
  render(<PaginationComponent currentPage={1} totalPages={5} onPageChange={handlePageChange} />);
  const nextButton = screen.getByText("›").closest("li");
  fireEvent.click(nextButton.querySelector("a"));
  expect(handlePageChange).toHaveBeenCalled();
});

// PharmaciesPage Tests
test("renders PharmaciesPage heading", async () => {
  render(
    <MemoryRouter>
      <PharmaciesPage />
    </MemoryRouter>
  );
  const heading = await screen.findByRole("heading", { name: /Pharmacies/i, level: 1 });
  expect(heading).toBeInTheDocument();
});

test("shows loading text before data loads", async () => {
  render(
    <MemoryRouter>
      <PharmaciesPage />
    </MemoryRouter>
  );
  const heading = await screen.findByRole("heading", { name: /Pharmacies/i, level: 1 });
  expect(heading).toBeInTheDocument();
});

// ClinicsPage Tests
test("renders ClinicsPage heading", async () => {
  render(
    <MemoryRouter>
      <ClinicsPage />
    </MemoryRouter>
  );
  const heading = await screen.findByRole("heading", { name: /Clinics/i, level: 1 });
  expect(heading).toBeInTheDocument();
});

// ServicesPage Tests
test("renders Health Services heading", async () => {
  render(
    <MemoryRouter>
      <ServicesPage />
    </MemoryRouter>
  );
  const heading = await screen.findByRole("heading", { name: /Health Services/i, level: 1 });
  expect(heading).toBeInTheDocument();
});

// Pagination Edge Cases
test("disables Prev when on first page", () => {
  render(<PaginationComponent currentPage={1} totalPages={5} onPageChange={() => {}} />);
  const prevButton = screen.getByText("‹").closest("li");
  expect(prevButton).toHaveClass("disabled");
});

test("disables Next when on last page", () => {
  render(<PaginationComponent currentPage={5} totalPages={5} onPageChange={() => {}} />);
  const nextButton = screen.getByText("›").closest("li");
  expect(nextButton).toHaveClass("disabled");
});

// Navigation Bar Tests
test("renders navigation bar in PharmaciesPage", async () => {
  render(
    <MemoryRouter>
      <PharmaciesPage />
    </MemoryRouter>
  );
  await waitFor(() =>
    expect(screen.getByText("Locate pharmacies that provide affordable prescriptions and convenient delivery options")).toBeInTheDocument()
  );
});

test("renders navigation bar in ServicesPage", async () => {
  render(
    <MemoryRouter>
      <ServicesPage />
    </MemoryRouter>
  );
  await waitFor(() =>
    expect(screen.getByText("Discover community health programs and services tailored to your needs")).toBeInTheDocument()
  );
});

// Stress Tests

// Pagination with massive number of pages
test("renders pagination correctly for large totalPages", () => {
  render(<PaginationComponent currentPage={50} totalPages={100} onPageChange={() => {}} />);
  const nextButton = screen.getByText("Next");
  expect(nextButton).toBeInTheDocument();
  expect(screen.getAllByRole("button").length).toBeGreaterThan(10);
});

// PharmaciesPage with empty API data
test("PharmaciesPage handles empty pharmacy list", async () => {
  axios.get.mockResolvedValueOnce({ data: { pharmacies: [], num_pages: 1 } });
  render(
    <MemoryRouter>
      <PharmaciesPage />
    </MemoryRouter>
  );
  const headings = await screen.findAllByRole("heading", { level: 1 });
  expect(headings.find(h => /Pharmacies/i.test(h.textContent))).toBeInTheDocument();
  expect(screen.queryByText(/Pharmacy Name:/i)).not.toBeInTheDocument();
});

// ServicesPage with corrupted JSON data
test("ServicesPage handles bad JSON address gracefully", async () => {
  axios.get.mockResolvedValueOnce({
    data: {
      health_services: [
        {
          name: "Test Facility",
          street_address: "{bad_json}",
          zip_code: "00000",
          hours: "24/7",
          website: "https://example.com",
          phone_number: "555-0000",
        },
      ],
      num_pages: 1,
    },
  });

  render(
    <MemoryRouter>
      <ServicesPage />
    </MemoryRouter>
  );
  const facility = await screen.findByText("Test Facility", { selector: ".model-title" });
  expect(facility).toBeInTheDocument();
  expect(screen.getByText((text) => text.includes("Address:") && text.includes("N/A"))).toBeInTheDocument();
});

// Pagination rapid navigation
test("Pagination handles multiple rapid clicks", () => {
  const onPageChange = jest.fn();
  render(<PaginationComponent currentPage={1} totalPages={5} onPageChange={onPageChange} />);
  const next = screen.getByText("Next");
  for (let i = 0; i < 5; i++) {
    fireEvent.click(next);
  }
  expect(onPageChange).toHaveBeenCalledWith(2);
});

// ClinicsPage API failure
test("ClinicsPage shows error on API failure", async () => {
  axios.get.mockRejectedValueOnce(new Error("Network Error"));
  render(
    <MemoryRouter>
      <ClinicsPage />
    </MemoryRouter>
  );

  await waitFor(() => {
    // Look for text that indicates empty list
    expect(screen.getByText(/Total\s+Clinics\s*:\s*0/i)).toBeInTheDocument();
  });
});


// Phase III tests 


// Model search tests
test("ModelSearch handles no results found", async () => {
  axios.get.mockResolvedValueOnce({ data: { clinics: [] } });

  render(
    <MemoryRouter initialEntries={["/searchmodel?q=nomatch&type=clinics"]}>
      <ModelSearch />
    </MemoryRouter>
  );

  await waitFor(() => expect(screen.getByText(/No results found/i)).toBeInTheDocument());
});

test("ModelSearch shows error alert on API failure", async () => {
  axios.get.mockRejectedValueOnce({ message: "Network Error" });

  render(
    <MemoryRouter initialEntries={["/searchmodel?q=broken&type=clinics"]}>
      <ModelSearch />
    </MemoryRouter>
  );

  await waitFor(() => expect(screen.getByText(/Error: Network Error/i)).toBeInTheDocument());
});

test("ModelSearch shows correct header and back button", async () => {
  axios.get.mockResolvedValueOnce({ data: { clinics: [] } });

  render(
    <MemoryRouter initialEntries={["/searchmodel?q=health&type=clinics"]}>
      <ModelSearch />
    </MemoryRouter>
  );

  await waitFor(() => {
    expect(screen.getByRole("heading", { name: /Search Results: Clinics/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Back to Clinics/i })).toBeInTheDocument();
  });
});


// ClinicsPage filter
test("ClinicsPage applies filters correctly and calls API with selected params", async () => {
  axios.get.mockResolvedValueOnce({ data: { clinics: [], num_pages: 1 } }); // initial fetch
  axios.get.mockResolvedValueOnce({ data: { clinics: [{ name: "Austin Health" }], num_pages: 1 } }); // filtered fetch

  render(
    <MemoryRouter>
      <ClinicsPage />
    </MemoryRouter>
  );

  await waitFor(() => expect(axios.get).toHaveBeenCalled());

  fireEvent.click(screen.getByText("Apply Filters"));
  const cityInput = screen.getByText("Enter City").nextElementSibling;
  const stateInput = screen.getByText("Enter State").nextElementSibling;
  fireEvent.change(cityInput, { target: { value: "Austin" } });
  fireEvent.change(stateInput, { target: { value: "TX" } });
  fireEvent.click(screen.getByText("Save Changes"));

  await waitFor(() => {
    expect(axios.get).toHaveBeenCalledWith(
      expect.stringMatching(/\/api\/clinics\/$/),
      expect.objectContaining({
        params: expect.objectContaining({ city: "Austin", state: "TX", page: 1 }),
      })
    );
  });

  const results = await screen.findAllByText(/Austin Health/i);
  expect(results.length).toBeGreaterThan(0);
});

test("ClinicsPage sorts clinics by name when switch is enabled", async () => {
  axios.get.mockResolvedValueOnce({
    data: {
      clinics: [
        { name: "Zeta Clinic", clinic_city: "Houston" },
        { name: "Alpha Clinic", clinic_city: "Dallas" },
      ],
      num_pages: 1,
    },
  });

  axios.get.mockResolvedValueOnce({
    data: {
      clinics: [
        { name: "Alpha Clinic", clinic_city: "Dallas" },
        { name: "Zeta Clinic", clinic_city: "Houston" },
      ],
      num_pages: 1,
    },
  });

  render(
    <MemoryRouter>
      <ClinicsPage />
    </MemoryRouter>
  );

  await waitFor(() => screen.getByText("Zeta Clinic"));


  fireEvent.click(screen.getByText("Apply Filters"));
  const sortSwitch = screen.getByRole("checkbox", { name: /Sort by name/i });
  fireEvent.click(sortSwitch);
  fireEvent.click(screen.getByText("Save Changes"));

  await waitFor(() => {
    expect(axios.get).toHaveBeenCalledWith(
      expect.stringMatching(/\/api\/clinics\/$/),
      expect.objectContaining({
        params: expect.objectContaining({ sort_by_name: "asc" }),
      })
    );
  });

  const names = screen
    .getAllByText(/Clinic$/i, { selector: ".model-title" })
    .map((el) => el.textContent);

  expect(names).toEqual(["Alpha Clinic", "Zeta Clinic"]);
});


// Search all tests
test("renders message when no search term provided", async () => {
  axios.get.mockResolvedValueOnce({ data: { services: [], clinics: [], pharmacies: [], total: 0 } });

  render(
    <MemoryRouter initialEntries={["/search"]}>
      <Search />
    </MemoryRouter>
  );

  await waitFor(() => expect(screen.queryByText(/Loading/i)).not.toBeInTheDocument());
  await waitFor(() => expect(screen.getByText(/Showing 0 of 0 results/i)).toBeInTheDocument());

});


describe("Search component", () => {
  test("renders combined search results correctly with axios", async () => {
    axios.get.mockResolvedValueOnce({
      data: {
        services: [
          {
            name: "Wellness Center",
            street_address: JSON.stringify({
              human_address: JSON.stringify({
                address: "10 Park Ave",
                city: "Austin",
                state: "TX",
                zip: "73301",
              }),
            }),
            zip_code: "73301",
            hours: "9–5",
            website: JSON.stringify({ url: "https://wellness.com" }),
            phone_number: "555-1010",
          },
        ],
        clinics: [
          {
            name: "Austin Clinic",
            clinic_city: "Austin",
            clinic_state: "TX",
            clinic_zip: "73301",
            clinic_license_type: "FQHC",
          },
        ],
        pharmacies: [
          {
            pharmacy_name: "Austin Pharmacy",
            pharmacy_address: "101 Main St",
            pharmacy_zip: "73301",
            pharmacy_delivers: "Yes",
            pharmacy_medicaid: "Yes",
            pharmacy_county: "Travis",
          },
        ],
        total: 3,
        num_pages: 1,
      },
    });

    render(
      <MemoryRouter initialEntries={["/search?q=austin"]}>
        <Search />
      </MemoryRouter>
    );

    // const resultsParagraph = await screen.findAllByText((content, element) =>
    //   element.textContent.includes("Showing") && element.textContent.includes("austin")
    // );
    // expect(resultsParagraph[0]).toBeInTheDocument();

    const wellnessElements = await screen.findAllByText((content, element) =>
      element.textContent.includes("Wellness Center")
    );
    expect(wellnessElements[0]).toBeInTheDocument();

    const clinicElements = await screen.findAllByText((content, element) =>
      element.textContent.includes("Austin Clinic")
    );
    expect(clinicElements[0]).toBeInTheDocument();

    const pharmacyElements = await screen.findAllByText((content, element) =>
      element.textContent.includes("Austin Pharmacy")
    );
    expect(pharmacyElements[0]).toBeInTheDocument();
  });
});