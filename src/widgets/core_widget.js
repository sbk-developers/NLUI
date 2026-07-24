import { App } from "../core/app";
import { genarateClassName,createStyle ,createMediaScreen,createAnimation} from "../core/css_manager";

export class Widget{
    constructor(element,props={},defaultStyle={}){
        /** create main element */
        this.element = element;
        this.props = props;
        const style = {...defaultStyle,...this.props.style}
        this.id = props.id;
        this.className = genarateClassName()
        this.element.className = this.className;
        this.styleTag = document.createElement("style")

        document.head.appendChild(this.styleTag)

        /** set hover,active,focus efect */
        this.styleTag.textContent += createStyle(this.className,{
            style,
            hover:props.hover,
            active:props.active,
            focus:props.focus
        })

        /** set media screen control */
        if(this.props.media){
        this.styleTag.textContent += createMediaScreen(this.className,props.media)
        }
        /** set animation */

        if(this.props.animation){
            this.styleTag.textContent += createAnimation(this.className,props.animation)
        }
   
        
        /** check all attribuit */

        /** set default style */

        // if(defaultStyle){
        //     Object.assign(this.element.style,defaultStyle)
        // }

        /** check id an register */
        if(props.id){
            
            this.setID(props.id)


        }

        /** check style to add */
        if(props.style){
            this.style = props.style;
            Object.assign(this.element.style,this.style)
            

        }
        /** check visible to hide and show */
        if(props.visible === false){
            this.hide();
        }
        /** check event  */
        if(this.props.onEvent){
            for(const [event,handler] of Object.entries(this.props.onEvent || {})){
                this.onEvent(event,handler)
            }
        }


    }
    /** set animation */

    set animation(v){

        this.styleTag.textContent += createAnimation(this.className,v)
        // console.log(createAnimation(this.className,v))
    }
    /** set media screen */
    set media(v){
        this.styleTag.textContent += createMediaScreen(this.className,{media:v})
    }
    /** set hover efect */

    set hover(v){

        this.styleTag.textContent += createStyle(this.className,{hover:v})
    }
    /** set active efect*/
    set active(v){
        this.styleTag.textContent += createStyle(this.className,{active:v})
    }
    /** set focus efect */

    set focus(v){
        this.styleTag.textContent += createStyle(this.className,{focus:v})
    }
    /** set id to element */

    setID(id){
        this.id = id ;
        App.ids.register(id,this)
    }

    /** set style to element */
    setStyle(style){
        Object.assign(this.style,style)
        Object.assign(this.element.style,style)
        
    }
    /** create event handler to handle event */
    onEvent(event,handler){
        this.element.addEventListener(event,handler)
    }

    /** set hide and show */
    hide(){
        this.element.style.display = 'none';
        console.log(this.element)
    }

    show(){
        this.element.style.display = "";
    }

}