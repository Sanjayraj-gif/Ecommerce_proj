import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, Spinner, Alert } from 'react-bootstrap';

const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo?.token}`,
          },
        };
        const { data } = await axios.get('/api/admin/analytics', config);
        setAnalytics(data);
        setLoading(false);
      } catch (err) {
        setError(err.response && err.response.data.message ? err.response.data.message : err.message);
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  return (
    <Container className="py-5">
      <h1 className="mb-4">Admin Dashboard</h1>
      {loading ? (
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      ) : error ? (
        <Alert variant="danger">{error}</Alert>
      ) : (
        <Row>
          <Col md={3} className="mb-3">
            <Card className="text-center shadow-sm">
              <Card.Body>
                <Card.Title>Total Users</Card.Title>
                <Card.Text className="fs-2 fw-bold">{analytics.totalUsers}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3} className="mb-3">
            <Card className="text-center shadow-sm">
              <Card.Body>
                <Card.Title>Total Orders</Card.Title>
                <Card.Text className="fs-2 fw-bold">{analytics.totalOrders}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3} className="mb-3">
            <Card className="text-center shadow-sm">
              <Card.Body>
                <Card.Title>Total Revenue</Card.Title>
                <Card.Text className="fs-2 fw-bold">${analytics.totalRevenue}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={3} className="mb-3">
            <Card className="text-center shadow-sm">
              <Card.Body>
                <Card.Title>Total Products</Card.Title>
                <Card.Text className="fs-2 fw-bold">{analytics.totalProducts}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default AdminDashboard;
