import { Container, Card, Button } from "react-bootstrap";

function CardRB(){

return(

<Container>
<Card style={{ width: '18rem' }}>
<Card.Img 
variant="top" 
src="https://picsum.photos/600/400"/>
<Card.Body>
<Card.Title>
Ejemplo Card Bootstrap
</Card.Title>
<Card.Text>
Ejemplo de tarjeta con React Bootstrap
</Card.Text>
<Button variant="primary">
Ver más
</Button>
</Card.Body>
</Card>
</Container>
)
}
export default CardRB;