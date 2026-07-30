
class Navigator{
    static base = "/";

    static configBasePath({base="/"}){
        this.base = base.endsWith("/") ? base.slice(0,-1) : base
    }
    static getPath(){
        let path = location.pathname;
        if(this.base !== "/" && path.startsWith(this.base)){
            path = path.slice(this.base.length);
            return path || "/";
        }
    }
    static push(path){
        history.pushState({},"",this.base+path)
        app.run()
    }
    static replece(path){
        history.replaceState({},"",this.base+path)
        app.run()
    }
    static back(){
        history.back()
        app.run()
    }
    static forword(){
        history.forward()
    }
}

export {Navigator}