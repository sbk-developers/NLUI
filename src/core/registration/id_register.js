

class IDRegister{
    constructor(){
        /** create id container */
        this.ids = {}
    }
    register(id,widget){
        /** check id have */
        if(!id)return;

        /** check id is already registered */
        if(this.ids[id]){
            throw new Error(`ID: ${id} is already exists`);
        }
        this.ids[id] = widget;
    }
    get(id){
        /** chech id is registered or not registered */
        if(!this.ids[id]) throw new Error(`no widget found for ${id}`);

        return this.ids[id]

    }
    remove(id){
        /** chech id is registered or not registered */

        if(!this.ids[id]) throw new Error(`no widget found for ${id}`);

        delete this.ids[id];


    }
}

export { IDRegister}