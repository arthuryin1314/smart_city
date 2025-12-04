import axios from 'axios'

const instance = axios.create({
    baseURL: 'http://localhost:8080',
})

// 响应拦截器
instance.interceptors.response.use(
    res=>{
        if(res.status==200){
            return res.data
        }else{
            return Promise.reject(res)
        }
    },err=>{
        return Promise.reject(err)
    })
export default instance