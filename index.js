require('dotenv').config()
const express = require('express')

  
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







