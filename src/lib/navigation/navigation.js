import { Row } from "../../widgets/layouts/row";
import { IconButton } from "../../widgets/buttons/iconbutton";
import { ListView } from "../../widgets/listView/list_view";
import { Text } from "../../widgets/field/text";
import { App } from "../../core/app";

class _top_app_bar {
    constructor(props = {}) {
        console.log("TopAppBar Created", this);
        this.props = props;

        this.nav = Row();

        this.nav.setStyle({
            height: "60px",
            width: "100%",
            position: "sticky",
            backgroundColor: App.Theme.Colors.secondery,
            justifyContent: "space-between",
            alignItems: "center",
            display: "flex",
            top: "0",
            zIndex: "1000",
            transition: "background 0.3s ease",
            color:App.Theme.Colors.text,
            ...(props.style || {})
        });

        if (props.id) {
            this.id = props.id;
        }

        /**************** Left Icon ****************/

        if (props.leftIcon) {
            this.leftIcon = this.createIconButton(
                props.leftIcon,
                props.leftIconAction
            );
           

            this.nav.addWidget(this.leftIcon);
        }
        
        
        
        /**************** Title ****************/

        if (props.title) {
            this.title = Text();

            this.title.setStyle({
                fontSize: "20px",
                color: App.Theme.Colors.text,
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

            this.links.setStyle({
                backgroundColor: App.Theme.Colors.primary,
                height: "80%",
                width: "70%",
                borderRadius: "5px",
                marginRight: "5px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                cursor: "default",
                ...(props.linkStyle || {})
            });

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
                console.log("right icon")
            this.nav.addWidget(this.rightIcon);
            this.rightIcon.media = {
                "(max-width:480px)":{
                    display:"none"
                }
            }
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
            color:App.Theme.Colors.text
        });

        button.icon = icon;

        for (const [event, handler] of Object.entries(actions)) {
            button.onEvent(event, handler);
        }

        return button;
    }

    set id(value) {
        App.ids.register(value, this);
        this.props.id = value;
    }

    get id() {
        return this.props.id;
    }

    leftIconAction(event, handler) {
        this.leftIcon?.onEvent(event, handler);
    }

    rightIconAction(event, handler) {
        this.rightIcon?.onEvent(event, handler);
    }
    onMount(){}
    onUnmount(){}
}

function TopAppBar(props = {}) {
    return new _top_app_bar(props);
}

export { TopAppBar };