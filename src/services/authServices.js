import axiosClient from "@/lib/axiosClient";
export async function register(data){
    try{
        console.log(data)
  const response =await axiosClient.post("auth/local/register",data,{
            headers:{
                "Content-Type":"multipart/form-data"
            }
        })
        return response.data;

    }catch(err){
      throw err;
    }

    
}
export async function login(data){
    return axiosClient.post("auth/local", data);
    
}