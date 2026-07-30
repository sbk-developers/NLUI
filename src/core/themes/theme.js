class _theme{
    constructor(){
        this.Colors = {
            primary:"#fff",
            secondery:"#ddd",
            text:"#111"
        }
        let oldTheme = localStorage.getItem('theme');
        if(oldTheme === "Dark"){
           
            this.Colors.primary = "#01082a";
            this.Colors.secondery = "#333";
            this.Colors.text = "#fff";
            document.body.style.color = this.Colors.text
            document.body.style.background = this.Colors.primary
        }
        if(oldTheme === "Light"){
            
            this.Colors.primary = "#d2d4e1";
            this.Colors.secondery = "#ddd";
            this.Colors.text = "#111"
            document.body.style.color = this.Colors.text
            document.body.style.background = this.Colors.primary

        }

        document.documentElement.style.setProperty("--primary",this.Colors.primary)
        document.documentElement.style.setProperty("--secondery",this.Colors.secondery)
        document.documentElement.style.setProperty("--text",this.Colors.text)

    }
    set_theme(theme){
        let oldTheme = localStorage.getItem("theme");
        if(theme === oldTheme) return;

        if(theme === "Dark"){
            localStorage.setItem("theme",theme);
            this.Colors.primary = "#01082a";
            this.Colors.secondery = "#333";
            this.Colors.text = "#fff";
            document.body.style.color = this.Colors.text
            document.body.style.background = this.Colors.primary
        }
        if(theme === "Light"){
            localStorage.setItem("theme",theme);
            this.Colors.primary = "#d2d4e1";
            this.Colors.secondery = "#ddd";
            this.Colors.text = "#111"
            document.body.style.color = this.Colors.text
            document.body.style.background = this.Colors.primary

        }
        document.documentElement.style.setProperty("--primary",this.Colors.primary)
        document.documentElement.style.setProperty("--secondery",this.Colors.secondery)
        document.documentElement.style.setProperty("--text",this.Colors.text)
    }
    currentTheme(){
        return localStorage.getItem("theme")
    }
}

export {_theme}