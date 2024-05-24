const { readFile } = require('fs/promises')
const { error } = require('./constants')

const DEFAULT_OPTION = {
  maxLines: 3,
  fields: ['id', 'name', 'profession', 'age']
}

class File {
  static async csvToJson(filePath) {
    const content = await readFile(filePath, 'utf8')
    const validation = this.isValid(content)

    if (!validation.valid) throw new Error(validation.error)

    return this.parseCSVToJSON(content)
  }

  static isValid(csvString, options = DEFAULT_OPTION) {
    // to see the content of the file
    // $ node -> fs.readFileSync('./mocks/three-items-valid.csv', 'utf8')
    const [headers, ...fielWithoutHeader] = csvString.split(/\r?\n/)

    const isHeaderValid = headers === options.fields.join(',')

    if (!isHeaderValid) {
      return {
        error: error.FILE_FIELDS_ERROR_MESSAGE,
        valid: false
      }
    }

    if (
        !fielWithoutHeader.length ||
        (fielWithoutHeader.length > options.maxLines)
      ) {
      return {
        error: error.FILE_LENGTH_ERROR_MESSAGE,
        valid: false
      }
    }

    return { valid: true }
  }

  static parseCSVToJSON(csvString) {
    const lines = csvString.split(/\r?\n/)
    const firstLine = lines.shift()
    const header = firstLine.split(',')

    const users = lines.map(line => {
      const columns = line.split(',')
      const user = {}

      for (const indexColum in columns) {
        user[header[indexColum]] = columns[indexColum].trim()
      }

      return user
    })

    return users
  }
}

module.exports = File