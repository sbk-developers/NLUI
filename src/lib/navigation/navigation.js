import { Row } from "../../widgets/layouts/row";
import { IconButton } from "../../widgets/buttons/iconbutton";
import { ListView } from "../../widgets/listView/list_view";
import { Text } from "../../widgets/field/text";
import { App } from "../../core/app";

class _top_app_bar {
    constructor(props = {}) {
        
        this.props = props;

        this.nav = Row();
        this.isLeftClick = false;
        this.isRightClick = false
        this.nav.className = "top_app_bar"
        if (props.id) {
            this.id = props.id;
        }

        /**************** Left Icon ****************/

        if (props.leftIcon) {
            this.leftIcon = this.createIconButton(
                props.leftIcon,
                props.leftIconAction
            );

            this.leftIcon.className = "top_left_icon"
            this.nav.addWidget(this.leftIcon);
        }
        
        
        
        /**************** Title ****************/

        if (props.title) {
            this.title = Text();
            this.title.className = "top_title"
            this.title.setStyle({
                fontSize: "20px",
                color: "#669966",
                ...(props.titleStyle || {})
            });
            this.title.media = {
                "(max-width:480px)":{
                    display:"none"
                }
            }

            this.title.text = props.title;

            this.nav.addWidget(this.title);
        }

        /**************** Links ****************/

        if (props.linkItems) {
            this.links = ListView();

           this.links.className = "top_links"

            for (const item of props.linkItems) {
                this.links.addItems(item);
            }

            this.nav.addWidget(this.links);
        }

        /**************** Right Icon ****************/

        if (props.rightIcon) {
            this.rightIcon = this.createIconButton(
                props.rightIcon,
                props.rightIconAction
            );
                
            this.nav.addWidget(this.rightIcon);
            this.rightIcon.className = "top_right_icon"
        }

        this.element = this.nav.element;
    }

    createIconButton(icon, actions = {}) {
        const button = IconButton();

        button.setStyle({
            fontSize: "40px",
            height: "50px",
            width: "50px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            cursor: "pointer",
            color:"var(--text)"
        });

        button.icon = icon;

        for (const [event, handler] of Object.entries(actions)) {
            button.onEvent(event, handler);
            this.isLeftClick = !this.isLeftClick
            this.isRightClick = !this.isRightClick
        }
        this.isLeftClick = !this.isLeftClick
        this.isRightClick = !this.isRightClick
        

        return button;
    }

    set id(value) {
        App.ids.register(value, this);
        this.props.id = value;
    }

    get id() {
        return this.props.id;
    }
    setLeftIcon(i){
        this.leftIcon.icon = i;
    }
    setRightIcon(i){
        this.rightIcon.icon = i;
    }

    leftIconAction(event, handler) {
        this.leftIcon?.onEvent(event, handler);
    }

    rightIconAction(event, handler) {
        this.rightIcon?.onEvent(event, handler);
    }
    onMount(){}
    onUnmount(){}

    addSlider(widget){
        document.body.appendChild(widget.element)
    }
}

function TopAppBar(props = {}) {
    return new _top_app_bar(props);
}

export { TopAppBar };