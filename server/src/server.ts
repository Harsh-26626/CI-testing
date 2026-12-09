import app from "./app.js";

const PORT = process.env.PORT || 3000;

app.listen(PORT, (e) => {
  if(e) {
    console.log(`error starting application: ${e.message}`);
    process.exit(1);
  }
  console.log("server running port:", PORT);
});
