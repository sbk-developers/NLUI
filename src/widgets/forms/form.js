import {Widget} from '../core_widget'
import { styleProps } from '../styles_props_suggetions'

class _form extends Widget{
    constructor(props){
        super(document.createElement("form"),props)
        // this.element = document.createElement("form");
        if(props.action){
            this.action = props.action;
        }
        if(props.method){
            this.method =props.method;
        }
        if(props.enctype){
            this.enctype = props.enctype;
        }
        if(props.target){
            this.target = props.target;
        }
        if(props.autoComplete){
            this.autoComplete = props.autoComplete
        }
        if(props.noValidate){
            this.noValidate = props.noValidate;
        }
        if(props.acceptCharset){
            this.acceptCharset = props.acceptCharset;
        }
        if(props.name){
            this.name = props.name
        }
        if(props.fields){
            this.fields = props.fields
        }

    }

    set action(v){
        this.element.action = v;
    }
    get action(){
        return this.element.action
    }
    set method(v){
        this.element.method = v;
    }
    get method(){
        return this.element.method;
    }
    set enctype(v){
        this.element.enctype = v;
    }
    get enctype(){
        return this.element.enctype
    }
    set target(v){
        this.element.target = v;
    }
    get target(){
        return this.element.target
    }
    set autoComplete(v){
        this.element.autocomplete = v;
    }
    get autoComplete(){
        return this.element.autocomplete;
    }
    set noValidate(v){
        this.element.noValidate = v;
    }
    get noValidate(){
        return this.element.noValidate;
    }
    set acceptCharset(v){
        this.element.acceptCharset = v;
    }
    get acceptCharset(){
        return this.element.acceptCharset
    }
    set name(v){
        this.element.name =v;
    }
    get name(){
        return this.element.name
    }
    set fields(v){
        for(let fl of v){
            this.element.appendChild(fl.element)
        }
    }

    submit(){
        this.element.submit()
    }
}
function Form(props={
    style: styleProps,
    hover: styleProps,
    media: {
        String: styleProps
    },
    active: styleProps,
    focus: styleProps,
    animation: {
        keyframes: styleProps
    },
    action:"",
    method:"",
    enctype:"",
    target:"",
    autoComplete:"",
    noValidate:"",
    acceptCharset:"",
    name:"",
    fields:[],
    id:"",
    className:"",
    visible:true,
    onEvent:{},
}){
    return new _form(props)
}

export {Form}
