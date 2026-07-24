import axios from "axios"; 

const api=axios.create({
baseURL:"http://127.0.0.1:8000/api",
headers:{
  "Content-Type":"application/json",
},
})



export const consultarPrediccion = async (datosAuto) => {
 const respuesta=await api.post("/autos/predecir", datosAuto)  
  return respuesta.data;
};

export default api;