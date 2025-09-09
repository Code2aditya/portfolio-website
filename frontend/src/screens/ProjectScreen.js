import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col, Image, ListGroup, Card, Button } from 'react-bootstrap';
import Message from '../components/Message';
import Loader from '../components/Loader';
import { listProjectDetails } from '../actions/projectActions';

const ProjectScreen = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const projectDetails = useSelector((state) => state.projectDetails);
  const { loading, error, project } = projectDetails;

  useEffect(() => {
    dispatch(listProjectDetails(id));
  }, [dispatch, id]);

  return (
    <>
      <Link className="btn btn-light my-3" to="/">
        Go Back
      </Link>
      {loading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{error}</Message>
      ) : (
        <Row>
          <Col md={6}>
            <Image src={project.image} alt={project.title} fluid />
          </Col>
          <Col md={3}>
            <ListGroup variant="flush">
              <ListGroup.Item>
                <h3>{project.title}</h3>
              </ListGroup.Item>
              <ListGroup.Item>
                <strong>Tags: </strong>
                {project.tags && project.tags.join(', ')}
              </ListGroup.Item>
              <ListGroup.Item>
                <strong>Description: </strong>
                {project.description}
              </ListGroup.Item>
            </ListGroup>
          </Col>
          <Col md={3}>
            <Card>
              <ListGroup variant="flush">
                <ListGroup.Item>
                  <Row>
                    <Col>Source:</Col>
                    <Col>
                      <a href={project.source} target="_blank" rel="noopener noreferrer">
                        <Button className="btn-block" type="button">
                          View Source
                        </Button>
                      </a>
                    </Col>
                  </Row>
                </ListGroup.Item>
                <ListGroup.Item>
                  <Row>
                    <Col>Visit:</Col>
                    <Col>
                      <a href={project.visit} target="_blank" rel="noopener noreferrer">
                        <Button className="btn-block" type="button">
                          Visit Project
                        </Button>
                      </a>
                    </Col>
                  </Row>
                </ListGroup.Item>
              </ListGroup>
            </Card>
          </Col>
        </Row>
      )}
    </>
  );
};

export default ProjectScreen;

