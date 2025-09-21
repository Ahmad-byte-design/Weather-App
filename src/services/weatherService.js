import axios from "axios";

const API_KEY = '94cb165194b24bb38e4141955251009'
const BaseUrl = 'https://api.weatherapi.com/v1/forecast.json'

export const getWeather = async (city="London" , days = 7 ) => {
    try{
        const response = await axios.get(`${BaseUrl}?key=${API_KEY}&q=${city}&days=${days}`)
        return response.data
}
catch(error){
    console.log(error.response?.data?.error?.message);
    throw new Error (  "field to get the weather please try again")
}
}