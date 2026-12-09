export function randomEmail():string{
    const num = Math.floor(Math.random()*10000)
    return `testuser${num}@yopmail.com`
}

export function randomName():string{
    const name = Math.floor(Math.random()*10000)
    return `TestUser${name}`
}

export function randomPassword():string{
  const number =Math.floor(Math.random()*10000)
  return `Test@${number}`
}

export function randomDOb(){
    const day = String(Math.floor(1+Math.random()*28))
    const month=String(Math.floor(1+Math.random()*12))
    const year = String(Math.floor(2000+Math.random()*12))
    return {day,month,year}
}

export function randomphone():string{
    const phn= Math.floor(Math.random()*100000)
    return `99${phn}`
}

export function randomAddress():string{
    return`${Math.floor(Math.random()*10000)} Test street`
}

