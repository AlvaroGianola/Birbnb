require('dotenv').config()
const express = require('express')

const { Pais } = require("./domain/Pais")
const { Ciudad } = require("./domain/Ciudad")
const { Direccion } = require("./domain/Direccion")

function main() {

	let arg = new Pais("Argentina")
	let bsas = new Ciudad("Buenos Aires", arg)
	let direccion = new Direccion()

	console.log(bsas.nombre)
	console.log(bsas.pais.nombre)


}

main()

const app = express()
const port = process.env.SERVER_PORT || 3000


app.get('/healthcheck', (req, res) => {
	// res.send("Hello world !")
	res.json({
		"status": "ok"
	})
})


app.listen(port, () => {
	console.log(`Server running on port ${port}`)
})





