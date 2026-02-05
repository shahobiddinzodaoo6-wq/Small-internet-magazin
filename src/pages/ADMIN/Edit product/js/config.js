export function uploderBase64(file){
    let reader = new FileReader()
    reader.readAsDataURL(file)
    return new Promise((res) => {
        reader.onload = () => {
            res(reader.result)
        }
    })
}