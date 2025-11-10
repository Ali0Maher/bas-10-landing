import { render } from '@faire/mjml-react/utils/render'
import fs from 'fs'
import path from 'path'
import { CustomerWelcomeEmail } from './emails'

const createDistFolder = () => {
    const dist = path.resolve(__dirname, 'dist')
    if (!fs.existsSync(dist)) {
        fs.mkdirSync(dist)
    }
}

const createHtmlFile = () => {
    fs.writeFileSync(
        path.resolve(__dirname, 'dist', 'customerWelcome.html'),
        render(<CustomerWelcomeEmail name="Abdallah" />).html
    )
}

createDistFolder()
createHtmlFile()
