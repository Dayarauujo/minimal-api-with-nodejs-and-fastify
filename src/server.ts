import fastify from "fastify";
import cors from "@fastify/cors"

const server = fastify({ logger: true });

server.register(cors,{
   origin:"*",
})

const teams = [
  { id: 1, name: "McLaren", base:"Working, United Kingdom" }, 
  { id: 2, name: "Mercedes", base:"Brackley, United Kingdom"},
  { id: 3, name: "Red Bull Racing", base:"Milton Kaynes, United Kingdom"}
];

const drivers = [
  {id:1, name:"Max Verstappen", team:"Red Bull Racing"},
  {id:2, name:"Lewis Hamilton", team:"ferrari"},
  {id:2, name:"Lando Norris", team:"McLaren"},
]

server.get("/teams", async (request, reply) => {
  reply.type("application/json").code(200);
  return [teams];
});

server.get("/drivers", async(request, Response)=>{
    Response.type("application/json").code(200);
    return[drivers]
})

interface DriveParams{
  id:string
}

server.get<{Params:DriveParams}>("/drivers/:id", async (request, Response) =>{
  const id = parseInt(request.params.id);
  const driver = drivers.find(d => d.id === id);

  if(!driver){
    Response.type("application/json").code(404);
    return {message: "Driver Not Found"}
  }else{
    Response.type("application/json").code(200);
    return {driver}}
  })


server.listen({port: 3333,host: '0.0.0.0'}, ()=>{
    console.log("server init");
});
