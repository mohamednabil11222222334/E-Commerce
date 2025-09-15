
import { connect } from "mongoose";

export const dbConn=connect('mongodb+srv://node2:GdWXbtJ23ZzoLMw7@cluster0.rwmlfza.mongodb.net/E_commerce').then(()=>{

console.log('database connected succesfly..')

})


//