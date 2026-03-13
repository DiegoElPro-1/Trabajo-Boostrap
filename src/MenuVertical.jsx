import { Container, Navbar, Nav } from "react-bootstrap";
function MenuVertical(){
return(
<Container>
<Navbar bg="dark" variant="dark" className="flex-column vh-100 p-3">
<Navbar.Brand>
Menu
</Navbar.Brand>
<Nav className="flex-column">
<Nav.Link href="/">InicioRB</Nav.Link>
<Nav.Link href="/cardrb">CardRB</Nav.Link>
<Nav.Link href="/">Inicio</Nav.Link>
</Nav>
</Navbar>
</Container>
)

}

export default MenuVertical;