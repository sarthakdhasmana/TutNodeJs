
//old way of importing the node module
// const http = require('http');

//new way for importing in nodejs
import http from 'node:http';


//now I need to create a server in node js
const server = http.createServer((req, res) => {

    //this is the response from NodeJs to browser that the status of website is 200(ok)
    res.statusCode = 200;
    //Response for the browser/client that the content type is plain text and utf-8
    res.setHeader('Content-Type', 'Text/html; charset=utf-8')

    //this would close the connection
    res.end("<h1>This is now Fixed NodeJs Server Response<h1>")
})

//which port we can use
const port = 3000

//it asks for which port and a callback function which is triggered
server.listen(port, () => {
    console.log('The server is Live and Listining');
})
