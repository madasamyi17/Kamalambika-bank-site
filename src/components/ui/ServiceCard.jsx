import { Button, Card, CardContent } from '@mui/material'

function ServiceCard({ title, description }) {
  return (
    <Card className="service-card" variant="outlined">
      <CardContent className="service-card-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <Button component="a" href="#contact" variant="text" color="primary">
          Contact the bank
        </Button>
      </CardContent>
    </Card>
  )
}

export default ServiceCard
