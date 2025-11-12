import axios from 'axios'

const random_index = Math.floor(Math.random() * 10) + 1;

const response = axios.get('https://jsonplaceholder.typicode.com/users')
    .then(response => {
        const users: any[] = response.data;
        const user = users.find(u => u.id === random_index);

        if (user) {
            console.log(`Selected User: ${user.name} (ID: ${user.id})`);

            const latitude = user.address.geo.lat;
            const longitude = user.address.geo.lng;

            const meteo_response = axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
            )
                .then(response => {
                    if (!response) return;
                    console.log('Current Weather:', response.data.current_weather);
                })
                .catch(error => console.error('Error:', error));
        } else {
            console.log("Users not found")
        }
    })
    .catch(error => console.log("error"))





