const generateBtn = document.getElementById("generate-button")
const colorsContainer = document.getElementById("colors-container")
const selectScheme = document.getElementById("select-scheme")
const colorPicker = document.getElementById("color-picker")

generateBtn.addEventListener('click', handleGenerateBtnClick)

async function handleGenerateBtnClick() {

    let apiDataScheme = null
    let color = colorPicker.value.slice(1)

    console.log(color)
    console.log(selectScheme.value)

    await fetch(`https://www.thecolorapi.com/scheme?hex=${color}&mode=${selectScheme.value.toLowerCase()}&count=5`)
        .then(res => res.json())
        .then(data => {
            apiDataScheme = data
    }) 
    
    debugger;
    for (let i=0; i<=5; i++) {
        let currentColor = document.getElementById(`color-${i+1}`)
        let currentHex = document.getElementById(`hex-${i+1}`)

        if (i==2) {
            currentColor.setAttribute("src", `${apiDataScheme.seed.image.bare}`)
            currentHex.innerText = `${apiDataScheme.seed.hex.value}`

            currentColor.style.visibility = "visible"
            currentHex.style.visibility = "visible"

            i++

            currentColor = document.getElementById(`color-${i+1}`)
            currentHex = document.getElementById(`hex-${i+1}`)
        }
    
        currentColor.setAttribute("src", `${apiDataScheme.colors[i].image.bare}`)
        currentHex.innerText = `${apiDataScheme.colors[i].hex.value}`

        currentColor.style.visibility = "visible"
        currentHex.style.visibility = "visible"
    }
}



