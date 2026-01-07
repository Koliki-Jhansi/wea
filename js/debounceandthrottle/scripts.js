const fetchData = async (cityname) => {
    const APIkey = 'a975c87cc7496e2b9f46fc354c680572'
    const error = document.getElementById("error")
    const output = document.getElementById("output")

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${APIkey}&units=metric`
        )

        if (!response.ok) {
            error.textContent = "City not found"
            output.innerHTML = ""
            return
        }

        const data = await response.json()
        console.log(data)
        const temperature=
        

        error.textContent = ""

        output.innerHTML = `
            <h3>${data.name}</h3>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Weather: ${data.weather[0].description}</p>
        `
    } catch (err) {
        error.textContent = "Something went wrong. Try again!"
        output.innerHTML = ""
        console.error(err)
    }
}

const callerFun = () => {
    const searchInput = document.getElementById("searchInput").value.trim()
    const error = document.getElementById("error")

    error.style.color = "red"

    if (!searchInput) {
        error.textContent = "Enter city name"
        return
    }

    fetchData(searchInput)
}
