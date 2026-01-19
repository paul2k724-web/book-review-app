// Task 13: Search by title using Promises with Axios
const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';
const TITLE = 'Harry Potter'; // Example title (partial match supported)

console.log(`Searching for books with title: "${TITLE}"...\n`);

axios.get(`${BASE_URL}/books/title/${encodeURIComponent(TITLE)}`)
    .then(response => {
        console.log('Status:', response.status);
        console.log('Books by Title:');
        console.log(JSON.stringify(response.data, null, 2));
    })
    .catch(error => {
        if (error.response) {
            console.error('Error:', error.response.status, error.response.data);
        } else {
            console.error('Error:', error.message);
        }
    });
