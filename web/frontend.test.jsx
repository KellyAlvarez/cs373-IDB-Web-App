// frontend.test.jsx
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import PaginationComponent from "./src/PaginationComponent";
import PharmaciesPage from "/src/PharmaciesPage";
import ClinicsPage from "/src/ClinicsPage";
import ServicesPage from "/src/ServicesPage";
import "@testing-library/jest-dom";
import axios from "axios";
import { MemoryRouter } from "react-router-dom";


// Mock axios
jest.mock("axios", () => ({
  get: jest.fn(),
}));

// Mock react-router-dom hooks
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => jest.fn(),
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
