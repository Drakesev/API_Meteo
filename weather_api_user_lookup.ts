import axios from 'axios';

interface Geo {
    lat: string;
    lng: string;
}

interface Address {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: Geo;
}

interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    address: Address;
    phone: string;
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    };
}

interface CurrentWeather {
    temperature: number;
    windspeed: number;
    winddirection: number;
    weathercode: number;
    time: string;
}

interface WeatherResponse {
    latitude: number;
    longitude: number;
    generationtime_ms: number;
    utc_offset_seconds: number;
    timezone: string;
    timezone_abbreviation: string;
    elevation: number;
    current_weather: CurrentWeather;
}


const getRandomUserWeather = async () => {
    try {
        const random_index = Math.floor(Math.random() * 10) + 1;

      
        const response = await axios.get<User[]>('https://jsonplaceholder.typicode.com/users');
        const users = response.data;

        const user = users.find(u => u.id === random_index);

        if (!user) {
            console.log("User not found");
            return;
        }

        console.log(`Selected User: ${user.name} (ID: ${user.id})`);

        const latitude = user.address.geo.lat;
        const longitude = user.address.geo.lng;

    
        const meteoResponse = await axios.get<WeatherResponse>(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );

        console.log('Current Weather:', meteoResponse.data.current_weather);
    } catch (error) {
        console.error('Error:', error);
    }
};

getRandomUserWeather();
