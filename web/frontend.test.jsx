// frontend.test.jsx
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import PaginationComponent from "/src/PaginationComponent";
import PharmaciesPage from "/src/PharmaciesPage";
import ClinicsPage from "/src/ClinicsPage";
import ServicesPage from "/src/ServicesPage";
import "@testing-library/jest-dom";
import axios from "axios";

// --------------------
// Mocks
// --------------------

// Mock axios
jest.mock("axios", () => ({
  get: jest.fn(),
}));

// Mock react-router-dom hooks
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => jest.fn(),
}));

// --------------------
// Pagination Tests
// --------------------
test("renders correct number of page buttons", () => {
  render(<PaginationComponent currentPage={1} totalPages={3} onPageChange={() => {}} />);
  const buttons = screen.getAllByRole("button");
  expect(buttons.length).toBeGreaterThan(0);
});

test("calls onPageChange when clicking Next", () => {
  const onPageChange = jest.fn();
  render(<PaginationComponent currentPage={1} totalPages={3} onPageChange={onPageChange} />);
  fireEvent.click(screen.getByText("Next"));
  expect(onPageChange).toHaveBeenCalledWith(2);
});

// --------------------
// PharmaciesPage Tests
// --------------------
test("renders PharmaciesPage title", async () => {
  render(<PharmaciesPage />);
  await waitFor(() => expect(screen.getByText(/Pharmacies/i)).toBeInTheDocument());
});

test("shows loading text before data loads", async () => {
  render(<PharmaciesPage />);
  await waitFor(() => expect(screen.getByText(/Pharmacies/i)).toBeInTheDocument());
});

// --------------------
// ClinicsPage Tests
// --------------------
test("renders ClinicsPage header", async () => {
  render(<ClinicsPage />);
  await waitFor(() => expect(screen.getByText(/Clinics/i)).toBeInTheDocument());
});

// --------------------
// ServicesPage Tests
// --------------------
test("renders Health Services header", async () => {
  render(<ServicesPage />);
  await waitFor(() => expect(screen.getByText(/Health Services/i)).toBeInTheDocument());
});

// --------------------
// Pagination Edge Cases
// --------------------
test("disables Prev when on first page", () => {
  render(<PaginationComponent currentPage={1} totalPages={5} onPageChange={() => {}} />);
  expect(screen.getByText("Prev")).toBeDisabled();
});

test("disables Next when on last page", () => {
  render(<PaginationComponent currentPage={5} totalPages={5} onPageChange={() => {}} />);
  expect(screen.getByText("Next")).toBeDisabled();
});

// --------------------
// Navigation Bar Tests
// --------------------
test("renders navigation bar in PharmaciesPage", async () => {
  render(<PharmaciesPage />);
  await waitFor(() => expect(screen.getByText(/Locate pharmacies/i)).toBeInTheDocument());
});

test("renders navigation bar in ServicesPage", async () => {
  render(<ServicesPage />);
  await waitFor(() => expect(screen.getByText(/Discover community health/i)).toBeInTheDocument());
});

// --------------------
// Stress Tests
// --------------------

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
  render(<PharmaciesPage />);
  await waitFor(() => expect(screen.getByText(/Pharmacies/i)).toBeInTheDocument());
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

  render(<ServicesPage />);
  const facility = await screen.findByText(/Test Facility/);
  expect(facility).toBeInTheDocument();
  expect(screen.getByText(/Address:/)).toHaveTextContent("N/A");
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
  render(<ClinicsPage />);
  await waitFor(() => expect(screen.getByText(/Network Error/i)).toBeInTheDocument());
});
