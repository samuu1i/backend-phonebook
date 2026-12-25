require('dotenv').config()
const morgan = require('morgan')
const express = require('express')
const Person = require('./models/person')

const app = express()
app.use(express.json())
const cors = require('cors')

app.use(cors())
app.use(express.static('dist'))

app.use(morgan((tokens, req, res) =>{
  return [
    tokens.method(req,res),
    tokens.url(req,res),
    tokens.status(req,res),
    tokens.res(req, res, 'content-length'), '-',
    tokens['response-time'](req,res),'ms',
    req.method === 'POST' ? JSON.stringify(req.body) : ''
  ].join(' ')
}))







app.get('/api/persons',(request, response) => {
  Person.find({}).then(persons => {
    response.json(persons)
  })
})

app.get('/info',(request, response) => {
  const count  = persons.length
  const date = new Date()
  response.send(`
    <div>
      <p>Phonebook has info for ${count} people </p>
      <p>${date}</p>
    </div>`)
})

app.get('/api/persons/:id',(request, response) => {
  const id = Number(request.params.id)
  const person = persons.find(person => person.id === id)

  if(person){
    response.json(person)
  }else{
    response.status(404).json({
      error : "user does not exist"
    })
  }
})


app.post('/api/persons', (request, response) => {
  
  const body = request.body

  if(!body.name || !body.number){
    return response.status(400).json({
      error : 'name or number missing'
    })
  }
  const nameExist = persons.some(person => person.name.toLowerCase() === body.name.toLowerCase())
  if(nameExist){
    return response.status(400).json({
      error : 'name must be unique'
    })
  }

  const person = {
    name : body.name,
    number : body.number,
    id : Math.floor(Math.random() * 1000000000)
  }


  persons = persons.concat(person)
  response.json(person)
})

  

app.delete('/api/persons/:id', (request, response) => {
  const id = Number(request.params.id)
  persons = persons.filter(person => person.id !== id)

  response.status(204).end()
})

const PORT = process.env.PORT

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})