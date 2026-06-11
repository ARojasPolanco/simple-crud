import express from 'express'
import {authenticate, sincronize} from '../config/database/database.js'
import {router} from '../routes/routes.js'
import '../modules/Users/user.model.js'

const port = process.env.PORT ?? 3000

const app = express()

app.use(express.json())

async function main() {
    try {
        await authenticate()
        await sincronize()
    } catch (error) {
        console.log(error)
    }
}

app.use('/api/v1', router)

main()

app.listen(port, () => {
    console.log(`Server running in port ${port}`)
})