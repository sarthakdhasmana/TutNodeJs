console.log('This is the turotial for the NodeJs Server');

// http = Just a module name
// const http = require('http');
// const requestListner = (req, res) => {
//     if (req.url == '/')
//         console.log('Someone Requested the website')
//     res.end('now you are in the website');
// }
// const server = http.createServer(requestListner);
// server.listen(3000,()=>{
//     console.log('Server Running on http://localhost:3000')
// });

//learning New stuff about the server

// const http = require('http');
// const requestListner = (req, res) => {
//     if (req.url == "/") {
//         console.log('You are in the Landing page of the website')
//     }
//     else if (req.url === '/About') {
//         console.log('This is the About Page')
//     }
//     else req.end('Nigga leave');
// }



const http = require('http');

const requestListner = (req, res) => {
    if (req.url === "/") {
        console.log('You are in the Landing page of the website');
        res.end('Welcome to the Landing Page');
    } else if (req.url === "/about") {
        console.log('This is the About Page');
        res.end('About Page');
    } else {
        res.statusCode = 404;
        res.end('Page Not Found');
    }
};

// const server = http.createServer(requestListner);

// server.listen(3000, () => {
//     console.log('Server is now running');
// });

const server = http.createServer(requestListner)
server.listen(3000, () => {
    console.log('Server is now running')
})
