let widgetCount = 0;

function genarateClassName(){
    return `nlui-${++widgetCount}`;
}

function objectToCss(obj={}){
    return Object.entries(obj).map(([key,value]) => {
        const cssKey = key.replace(/[A-Z]/g,m=> "-" + m.toLocaleLowerCase());
        return `${cssKey}:${value}`;

    }).join(";")
}

function createStyle(className,props){
    let css = "";
    if(props.style){
        css +=`.${className}{${objectToCss(props.style)}}\n`
    }
    if(props.hover){
        css +=`.${className}:hover{${objectToCss(props.hover)}}\n`
    }
    if(props.active){
        css +=`.${className}:active{${objectToCss(props.active)}}\n`
    }
    if(props.focus){
        css +=`.${className}:focus{${objectToCss(props.focus)}}\n`
    }
    

    return css
}

function createMediaScreen(className,props={}){
    let css = "";
    for(const [query,styles] of Object.entries(props)){
        css += `@media ${query}{\n`;
        css += `    .${className}{\n`;
        for(const [property,value] of Object.entries(styles)){
            let cssProperty = property.replace(/([A-Z])/g,'-$1').toLocaleLowerCase()
            css += `        ${cssProperty}:${value};\n`;
        }

        css += `    }\n`;
        css += '}\n';
    }
    return css
}


function createAnimation(className,props={}){
    let classCss = "";
    let aniCss  = "";

    classCss += `.${className}{\n`
    for(const [property,value] of Object.entries(props)){
        // console.log(props)
        // console.log("property:",property)
        // console.log("value:",value)
        // console.log(property)
        if(property !== "keyframes"){
            let cssProperty = property.replace(/([A-Z])/g,'-$1').toLocaleLowerCase();
            classCss += `   ${cssProperty}:${value};\n`
        }
    }
    classCss +='}\n\n\n';

    
    aniCss += `@keyframes ${props["animation-name"]}{\n`;
    for(const [property,value] of Object.entries(props)){
        
        if(property === "keyframes"){
            
            for(const [key,kvalue] of Object.entries(value)){
                
                aniCss += ` ${key}{\n`;
                
                for(const [prop,cvalue] of Object.entries(kvalue)){
                    let cssProperty = prop.replace(/([A-Z])/g,'-$1').toLocaleLowerCase()
                    aniCss += `         ${cssProperty}:${cvalue};\n`;
                }
                
                aniCss +='  }\n\n\n';

            }
        }
    }
    aniCss +='}\n'
    
    return classCss + aniCss
}



export {genarateClassName,createStyle,createMediaScreen,createAnimation}