import app from "./src/app.js";
import connectDb from "./src/db/db.js";
import config from "./src/config/config.js";

const PORT = config.PORT || 3000;

async function startServer(){

  try{

    await connectDb();

    app.listen(PORT, () =>{
      console.log(`Server started on Port:${PORT} `);
    })

  }
  catch(error){
    return console.error("Server start error", error);
  }

}

startServer();
