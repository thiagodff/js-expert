import { writeFile, readFile } from 'fs/promises'
import path from 'path'

export const save = async (data) => {
  // nao tem __filename e __dirname
  // const { pathname: databaseFile } = new URL('../database.json', import.meta.url)
  const databaseFile = path.resolve('database.json')
  const currentData = JSON.parse((await readFile(databaseFile)))
  currentData.push(data)

  await writeFile(databaseFile, JSON.stringify(currentData))
}
