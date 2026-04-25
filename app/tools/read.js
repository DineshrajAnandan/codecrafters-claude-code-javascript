import fs from 'fs'

export async function readFile(filePath) {
    try {
        return await fs.readFile(filePath, 'utf-8');
    }
    catch (err) {
        console.log("Error reading file: ", err)
    }
    
}
