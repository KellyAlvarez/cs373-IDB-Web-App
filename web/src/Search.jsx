import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import NavigationBar from './NavigationBar.jsx';
import { Container, Row, Col, Card, Spinner, Alert } from 'react-bootstrap';

function useQueryParam(name) {
  const { search } = useLocation();
  return new URLSearchParams(search).get(name);
}

export default function Search() {
  const term = useQueryParam('q') || '';
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState({ services: [], clinics: [], pharmacies: [] });

  useEffect(() => {
    if (!term.trim()) return; // nothing to search
    let abort = false;
    async function runSearch() {
      setLoading(true);
      setError('');
      try {
        const resp = await fetch(`/api/search_api/search?search_by=${encodeURIComponent(term)}`);
        if (!resp.ok) {
          throw new Error(`Search failed (${resp.status})`);
        }
        const data = await resp.json();
        if (!abort) {
          setResults({
            services: data.services || [],
            clinics: data.clinics || [],
            pharmacies: data.pharmacies || []
          });
        }
      } catch (e) {
        if (!abort) setError(e.message || 'Search failed');
      } finally {
        if (!abort) setLoading(false);
      }
    }
    runSearch();
    return () => { abort = true; };
  }, [term]);

  return (
    <>
      <NavigationBar />
      <Container fluid className="pt-3" style={{ marginTop: '30px', minHeight: '100vh'}}>
        <h3 className="mt-2 mb-4 text-center" style={{ marginTop: '16px' }}>
          Search Results
          </h3>
        {!term.trim() && <Alert variant="info">Enter a query in the search bar above.</Alert>}
        {loading && <div className="d-flex align-items-center"><Spinner animation="border" size="sm" className="me-2" /> Loading…</div>}
        {error && <Alert variant="danger">{error}</Alert>}
        {term.trim() && !loading && !error && (
          <>
            <Section title="Health Services" items={results.services} emptyText="No services found." type="service" />
            <Section title="Clinics" items={results.clinics} emptyText="No clinics found." type="clinic" />
            <Section title="Pharmacies" items={results.pharmacies} emptyText="No pharmacies found." type="pharmacy" />
          </>
        )}
      </Container>
    </>
  );
}

function Section({ title, items, emptyText, type }) {
  return (
    <div className="mb-5">
      <h2 className="fs-4 mb-3">{title} <small className="text-muted">({items.length})</small></h2>
      {items.length === 0 && <p className="text-muted fst-italic">{emptyText}</p>}
      <Row xs={1} md={2} lg={3} className="g-3">
        {items.map(item => (
          <Col key={`${type}-${item.id}`}>
            <Card className="h-100">
              <Card.Body>
                <Card.Title className="fs-6 mb-2">{item.name}</Card.Title>
                {type === 'service' && (
                  <>
                    <small className="d-block text-secondary">{item.street_address}</small>
                    <small className="d-block">{item.zip_code}</small>
                  </>
                )}
                {type === 'clinic' && (
                  <>
                    <small className="d-block text-secondary">{item.clinic_city}, {item.clinic_state}</small>
                    <small className="d-block">{item.clinic_zip}</small>
                  </>
                )}
                {type === 'pharmacy' && (
                  <>
                    <small className="d-block text-secondary">{item.pharmacy_address}</small>
                    <small className="d-block">{item.pharmacy_zip}</small>
                  </>
                )}
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
