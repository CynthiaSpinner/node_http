console.log("Hello World!\n==========\n");

// Exercise 1 Section
console.log("EXERCISE 1:\n==========\n");


//importing the http module
const http = require("http");

//creating the server with a callback function
const server = http.createServer((req, res) => {
    
    //array to store data chunks
    const chunks = [];

    //data event listener
    req.on('data', (chunk) => {
        chunks.push(chunk);
    });

    //end event listener
    req.on('end', () => {

      //routing 
        //converting chunks to string
        const body = Buffer.concat(chunks).toString();

        //conditional routing
        if (req.url === '/') {
            //handling root/home endpoint
            res.end('A message to show endpoint');
        } else if (req.url === '/about') {
            //handling about endpoint
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ 
                name: 'Cynthia Spinner',
                description: 'I am a software engineer and a mom, thats my life! I have lots of hobbies and interests',
                interests: 'Photography, Digital design, Building and designing custome furniture, interior design pretty much anything art related, music etc.'
            }));
        } else if (req.url === '/echo') {
            //handling echo endpoint
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({
                method: req.method,
                url: req.url,
                body: body
            }));
        } else {
            //handling 404 - not found
            res.statusCode = 404;
            res.end('404 - Not Found');
        }
    });
});

//setting my server to listen on port 3000
server.listen(3000, () => {
    console.log('Server is listening on localhost:3000');
});


