
async function GetUser() {
    try {

        const Url = 'https://api.freeapi.app/api/v1/public/randomusers?page=1&limit=10';
        const response = await fetch(Url);
        const data = await response.json();
        console.log(data.data.data);
    }
    catch (error) {
        console.log(error);
    }
}

GetUser();