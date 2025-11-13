import { Row, Col, Card, Badge } from 'react-bootstrap'
import "./ModelPages.css"; 
import { useNavigate } from "react-router-dom";
import React from "react";

/**
 * HighlightText - highlights search term within text
 */
function HighlightText({ text, searchTerm }) {
  if (!searchTerm || !text) return <>{text}</>;
  
  const textStr = String(text);
  const searchStr = String(searchTerm);
  const regex = new RegExp(`(${searchStr})`, 'gi');
  const parts = textStr.split(regex);
  
  return (
    <>
      {parts.map((part, index) => 
        regex.test(part) ? (
          <mark key={index} style={{ backgroundColor: '#ffeb3b', padding: '0 2px' }}>
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </>
  );
}

/**
 * HighlightedContent - recursively highlights text in React elements
 */
function HighlightedContent({ children, searchTerm }) {
  if (!searchTerm) return children;
  
  const highlightInChildren = (child) => {
    if (typeof child === 'string') {
      return <HighlightText text={child} searchTerm={searchTerm} />;
    }
    
    if (typeof child === 'number') {
      return <HighlightText text={String(child)} searchTerm={searchTerm} />;
    }
    
    if (React.isValidElement(child)) {
      // If it's a link, don't modify the href but highlight the text
      if (child.type === 'a') {
        return React.cloneElement(child, {
          children: highlightInChildren(child.props.children)
        });
      }
      
      // For other elements, recursively process children
      if (child.props && child.props.children) {
        return React.cloneElement(child, {
          children: highlightInChildren(child.props.children)
        });
      }
    }
    
    if (Array.isArray(child)) {
      return child.map((c, i) => <span key={i}>{highlightInChildren(c)}</span>);
    }
    
    return child;
  };
  
  return <>{highlightInChildren(children)}</>;
}

/**
 * ModelGrid - used by all three models (Clinics, Services, Pharmacies)
 * props:
 * - title: string
 * - totalLabel: string (e.g., "Clinics")
 * - items: array of objects; each needs at least { id, name }
 * - columns: array of { label, render: (item) => node } to show ≥5 attributes
 * - instanceBasePath: string (e.g., "/clinics")
 * - note: extra small text (e.g., "Filtering/sorting coming in Phase III")
 * - searchTerm: string (optional) - if provided, highlights matching text
 * - useDynamicPath: boolean (optional) - if true, uses item.basePath instead of instanceBasePath
 */
export default function ModelGrid({ title, totalLabel, items, columns, instanceBasePath, note, searchTerm, useDynamicPath }) {
  const navigate = useNavigate(); 

  const handleClick = (item) => {
    const path = useDynamicPath ? `${item.basePath}/${item.id}` : `${instanceBasePath}/${item.id}`;
    navigate(path);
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
            <Card onClick={() => handleClick(item)} className="h-100 model-card">
              <Card.Body>
                <Card.Title className="model-title">
                  <HighlightText text={item.name} searchTerm={searchTerm} />
                </Card.Title>
                <div className="mb-0 ps-3 model-attributes">
                  {columns.map((c, i) => (
                    <p key={i}>
                      <HighlightedContent searchTerm={searchTerm}>
                        {c.render(item)}
                      </HighlightedContent>
                    </p>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}