import { Row, Col, Card, Badge } from 'react-bootstrap'
import "./ModelPages.css"; 
import { useNavigate } from "react-router-dom";

/**
 * ModelGrid - used by all three models (Clinics, Services, Pharamcies)
 * props:
 * - title: string
 * - totalLabel: string (e.g., "Clinics")
 * - items: array of objects; each needs at least { id, name }
 * - columns: array of { label, render: (item) => node } to show ≥5 attributes
 * - instanceBasePath: string (e.g., "/clinics")
 * - note: extra small text (e.g., "Filtering/sorting coming in Phase III")
 */
export default function ModelGrid({ title, totalLabel, items, columns, instanceBasePath, note }) {

  const navigate = useNavigate(); 

  const handleClick = (id) => {

    navigate(`${instanceBasePath}/${id}`);
  };


  return (
    <div className="container" style={{ paddingTop: 20, paddingBottom: 40 }}>
      <div className="d-flex align-items-end justify-content-between mb-3">
        <div>
          <h2 className="mb-0">{title} List</h2>
          {note && <small className="text-muted">{note}</small>}
        </div>
        <Badge bg="secondary" className="fs-6">
          Total {totalLabel}: {items.length}
        </Badge>
      </div>

      <Row className="g-4">
        {items.map((item) => (
          <Col key={item.id} xs={12} sm={6} lg={4}>
            <Card onClick = {() => handleClick(item.id)} className="h-100 model-card">
              <Card.Body>
                <Card.Title className="model-title">{item.name}</Card.Title>
                <ul className="mb-0 ps-3 model-attributes">
                  {columns.map((c, i) => (
                    <li key={i}>{c.render(item)}</li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}