
class Navigator{
    static push(path){
        history.pushState({},"",path)
        app.run()
    }
    static replece(path){
        history.replaceState({},"",path)
        app.run()
    }
    static back(){
        history.back()
    }
}

export {Navigator}