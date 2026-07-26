import { App } from "../core/app";
import { genarateClassName,createStyle ,createMediaScreen,createAnimation} from "../core/css_manager";
import { styleProps } from "./styles_props_suggetions";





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
        this.style = this.element.style
        this.__visible = true

        

        document.head.appendChild(this.styleTag)

        /** set hover,active,focus efect */
        this.styleTag.textContent += createStyle(this.className,{
            style,
            hover:props.hover,
            active:props.active,
            focus:props.focus
        })
        this.updateStyle()

        /** set media screen control */
        if(this.props.media){
        this.styleTag.textContent += createMediaScreen(this.className,props.media)
        this.updateStyle()
        }
        /** set animation */

        if(this.props.animation){
            this.styleTag.textContent += createAnimation(this.className,props.animation)
            this.updateStyle()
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

       
        
        /** check visible to hide and show */
        if(props.visible === false){
            this.hide();
            this.__visible = false
        }else{
            this.show();
            this.__visible = true
        }
        /** check event  */
        if(this.props.onEvent){
            for(const [event,handler] of Object.entries(this.props.onEvent || {})){
                this.onEvent(event,handler)
            }
        }


    }
    /** set animation */

    set animation(v=styleProps){

        this.styleTag.textContent += createAnimation(this.className,v);
        this.updateStyle()
        // console.log(createAnimation(this.className,v))
    }
    /** set media screen */
    set media(v=styleProps){
        this.styleTag.textContent += createMediaScreen(this.className,v);
        this.updateStyle()
    }
    /** set hover efect */

    set hover(v=styleProps){

        this.styleTag.textContent += createStyle(this.className,{hover:v});
        this.updateStyle()
    }
    /** set active efect*/
    set active(v=styleProps){
        this.styleTag.textContent += createStyle(this.className,{active:v});
        this.updateStyle()
    }
    /** set focus efect */

    set focus(v=styleProps){
        this.styleTag.textContent += createStyle(this.className,{focus:v})
        this.updateStyle()
    }
    
    /** set id to element */

    setID(id){
        this.id = id ;
        App.ids.register(id,this)
    }

    /** set style to element */
    setStyle(style=styleProps){
        if(this.props.style){
            this.styleTag.textContent = createStyle(this.className,{style:this.props.style})
        }
        this.styleTag.textContent += createStyle(this.className,{style:style})
        this.updateStyle()
        
    }

    updateStyle(){
        this.style = this.element.style
    }
    /** create event handler to handle event */
    onEvent(event,handler){
        this.element.addEventListener(event,handler)
    }

    /** set hide and show */
    hide(){
        this.element.style.display = 'none';
        this.__visible = false
    }

    show(){
        this.element.style.display = "";
        this.__visible = true
    }
    
    toggleVisible(){

        this.element.style.display = this.__visible?"":"none"
    }

    clearContent(){
        this.element.innerHTML = ""
    }

    click(){
        this.element.click()
    }

    onMount(){
        //pass
    }
    onUnmount(){
        // pass 
    }

}