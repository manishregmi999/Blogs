// const http=require('http');
// const fs = require('fs');
// const lodash = require('lodash');
// const server = http.createServer((req, res)=>{
  
//   //lodash
//   const num = lodash.random(0, 20);
//   console.log(num);
  

//   const greet = lodash.once(() => {
// console.log("hello");
//   })

//   greet();
//   greet();//greet function can't be called twc since lodash.once doesnot allow a function to be called twice.
//   //set header content type
//     res.setHeader('Content-Type', 'text/html');

  
//     let path = './views/';

//     switch(req.url){

//       case'/':
//       path = path+'index.html';
//       res.statusCode=200;
//       break;

//       case'/about':
//       path = path+'about.html';
//       res.statusCode=200;
//       break;

//       //to redirect
//       case'/about123':
//       res.statusCode = 301;
//       res.setHeader('Location', '/about');
//       res.end();
//       break;

//       default:
//         path = path + '404.html';
//         res.statusCode=404;
//         break;
//     }


//   //send an html file
//   fs.readFile(path, (err, data)=>{
//     if(err){
//       console.log(err);
//       res.end();
//     } else {
//       res.write(data);
//       res.end();
//     }

//   });
// });

// server.listen(3003, 'localhost', ()=>{
//     console.log("Listening for requests on port 3000")
// });
































