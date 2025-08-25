fetch("https://www.thecolorapi.com/scheme?hex=00ff00")
    .then(res => res.json())
    .then(data => {
        console.log(data.colors[1])
        console.log(data.colors[2])
    })