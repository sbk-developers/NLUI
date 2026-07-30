
class Request{
    static baseUrl = "";
    static defaultHeaders = {}

    static config({
        baseUrl = "",
        headers = {}
    } = {}){
        this.baseUrl = baseUrl;
        this.defaultHeaders = headers
    }

    static async  request(url,options={}){
        const response = await fetch(this.baseUrl+url,{
            ...options,
            headers:{
                ...this.defaultHeaders,
                ...options.headers
            }
        });
        const contentType = response.headers.get("content-type");
        let data;
        if(contentType?.includes("application/json")){
            data = await response.json()
        }else{
            data = await response.text()
        }

        return {
            ok:response.ok,
            status:response.status,
            statusText:response.statusText,
            headers:response.headers,
            data
        }
    }
    static get(url,options={}){
        return this.request(url,{
            method:"GET",
            ...options
        });
    }

    static post(url,data,options={}){
        return this.request(url,{
            method:"POST",
            body:JSON.stringify(data),
            headers:{
                "Content-Type":"application/json",
                ...options
            }
        })
    }
    static put(url,data,options={}){
        return this.request(url,{
            method:"PUT",
            body:JSON.stringify(data),
            headers:{
                "Content-Type":"application/json",
                ...options
            }

        })
    }
    static patch(url,data,options={}){
        return this.request(url,{
            method:"PATCH",
            body:JSON.stringify(data),
            headers:{
                "Content-Type":"application/json",
                ...options
            }

        })
    }
    static delete(url,options={}){
        return this.request(url,{
            method:"DELETE",
            ...options
        })
    }
}

export default Request

