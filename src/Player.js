import React from "react";
import Card from "react-bootstrap/Card";

const cardStyle = {
  width: '18rem',
  margin: '1rem',
  boxShadow: '0px 0px 10px rgba(0,0,0,0.2)'
};

const Player = ({
  name = "Unknown",
  team = "No Team",
  nationality = "N/A",
  jerseyNumber = "00",
  age = "0",
  image = "https://via.placeholder.com/150"
}) => {
  return (
    <Card style={cardStyle}>
      <Card.Img variant="top" src={image} alt={name} height="250px" />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Team:</strong> {team}<br />
          <strong>Nationality:</strong> {nationality}<br />
          <strong>Jersey Number:</strong> {jerseyNumber}<br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default Player;
