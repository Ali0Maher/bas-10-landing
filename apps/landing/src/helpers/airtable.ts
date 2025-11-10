import { env } from '@bas10/env'
import Airtable from 'airtable'

const airtableClient = new Airtable({
    apiKey: env.AIRTABLE_API_KEY ?? '',
}).base(env.AIRTABLE_BASE_ID ?? '')

export default airtableClient
