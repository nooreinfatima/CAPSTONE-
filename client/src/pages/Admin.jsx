import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Table, Form, Button, Navbar, Nav, Badge, InputGroup, FormControl } from "react-bootstrap";
import "../styles/Admin.css"

const Admin = () => {
  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const [searchDonation, setSearchDonation] = useState("");
  const [searchRequest, setSearchRequest] = useState("");
  const [searchVolunteer, setSearchVolunteer] = useState("");

  // Fetch Donations
  const fetchDonations = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/donations");
      setDonations(res.data);
    } catch (err) {
      console.error("Error fetching donations:", err);
    }
  };

  // Fetch Requests
  const fetchRequests = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/requests");
      setRequests(res.data);
    } catch (err) {
      console.error("Error fetching requests:", err);
    }
  };

  // Fetch Volunteers
  const fetchVolunteers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/volunteers");
      setVolunteers(res.data);
    } catch (err) {
      console.error("Error fetching volunteers:", err);
    }
  };

  // Fetch Notifications
  const fetchNotifications = () => {
    const newNotifications = [
      ...donations.filter(d => d.status === "Pending"),
      ...requests.filter(r => r.status === "Pending")
    ];
    setNotifications(newNotifications);
  };

  useEffect(() => {
    fetchDonations();
    fetchRequests();
    fetchVolunteers();
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [donations, requests]);

  // Update Donation Status
  const updateDonationStatus = async (id, status) => {
    try {
      await axios.patch(`http://localhost:5000/api/donations/${id}/status`, { status });
      fetchDonations();
    } catch (err) {
      console.error(err);
    }
  };

  // Update Request Status
  const updateRequestStatus = async (id, status) => {
    try {
      await axios.patch(`http://localhost:5000/api/requests/${id}/status`, { status });
      fetchRequests();
    } catch (err) {
      console.error(err);
    }
  };

  // Filter functions
  const filteredDonations = donations.filter(d =>
    d.donationType.toLowerCase().includes(searchDonation.toLowerCase())
  );

  const filteredRequests = requests.filter(r =>
    r.requesterName.toLowerCase().includes(searchRequest.toLowerCase())
  );

  const filteredVolunteers = volunteers.filter(v =>
    v.name.toLowerCase().includes(searchVolunteer.toLowerCase())
  );

  return (
    <>
      {/* Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
        <Container>
          <Navbar.Brand>Admin Dashboard</Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link href="#">Home</Nav.Link>
            <Nav.Link href="#">Profile</Nav.Link>
            <Nav.Link href="#">Logout</Nav.Link>
            <Nav.Link disabled>
              Notifications <Badge bg="danger">{notifications.length}</Badge>
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container fluid>
        <Row className="mb-3">
          <Col md={4}>
            <InputGroup>
              <InputGroup.Text>Search Donations</InputGroup.Text>
              <FormControl
                placeholder="Type donation type..."
                value={searchDonation}
                onChange={(e) => setSearchDonation(e.target.value)}
              />
            </InputGroup>
          </Col>
          <Col md={4}>
            <InputGroup>
              <InputGroup.Text>Search Requests</InputGroup.Text>
              <FormControl
                placeholder="Type requester name..."
                value={searchRequest}
                onChange={(e) => setSearchRequest(e.target.value)}
              />
            </InputGroup>
          </Col>
          <Col md={4}>
            <InputGroup>
              <InputGroup.Text>Search Volunteers</InputGroup.Text>
              <FormControl
                placeholder="Type volunteer name..."
                value={searchVolunteer}
                onChange={(e) => setSearchVolunteer(e.target.value)}
              />
            </InputGroup>
          </Col>
        </Row>

        <Row>
          {/* Donations Panel */}
          <Col md={4}>
            <Card className="mb-4">
              <Card.Header>Donations</Card.Header>
              <Card.Body style={{ maxHeight: "400px", overflowY: "auto" }}>
                <Table striped bordered hover responsive size="sm">
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Qty</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDonations.map(d => (
                      <tr key={d._id}>
                        <td>{d.donationType}</td>
                        <td>{d.quantity}</td>
                        <td>
                          <Form.Select
                            value={d.status}
                            onChange={(e) => updateDonationStatus(d._id, e.target.value)}
                          >
                            <option>Pending</option>
                            <option>Approved</option>
                            <option>Completed</option>
                          </Form.Select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>

          {/* Requests Panel */}
          <Col md={4}>
            <Card className="mb-4">
              <Card.Header>Help Requests</Card.Header>
              <Card.Body style={{ maxHeight: "400px", overflowY: "auto" }}>
                <Table striped bordered hover responsive size="sm">
                  <thead>
                    <tr>
                      <th>Requester</th>
                      <th>Type</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRequests.map(r => (
                      <tr key={r._id}>
                        <td>{r.requesterName}</td>
                        <td>{r.requestType}</td>
                        <td>
                          <Form.Select
                            value={r.status}
                            onChange={(e) => updateRequestStatus(r._id, e.target.value)}
                          >
                            <option>Pending</option>
                            <option>In Progress</option>
                            <option>Completed</option>
                          </Form.Select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>

          {/* Volunteers Panel */}
          <Col md={4}>
            <Card className="mb-4">
              <Card.Header>Volunteers</Card.Header>
              <Card.Body style={{ maxHeight: "400px", overflowY: "auto" }}>
                <Table striped bordered hover responsive size="sm">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Skills</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredVolunteers.map(v => (
                      <tr key={v._id}>
                        <td>{v.name}</td>
                        <td>{v.email}</td>
                        <td>{v.skills}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Admin;
