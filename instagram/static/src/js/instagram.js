import {registry} from "@web/core/registry";
import {useService} from "@web/core/utils/hooks";
import {useState} from "@odoo/owl";
import {Component} from "@odoo/owl";
import {renderToElement, renderToString} from "@web/core/utils/render";
import { standardFieldProps } from "@web/views/fields/standard_field_props";


const actionRegistry = registry.category("actions");

export class Instagram extends Component {
    static props = {
        ...standardFieldProps,
    };
    setup() {
        super.setup();
        this.orm = useService('orm');
        // this.onClickLike(val)
        // this.onClickDislike(val)
        this._fetch_data();
        this.state = useState({
            value: "",
            comments: "",
            likes: "",
            dislikes: "",
        });
        console.log(this.props)
        // You can add your state, hooks, or services here
    }

    async _fetch_data() {
        let result = await this.orm.call("instagram", "get_tiles_data", [], {});
        let result_comments = await this.orm.call("instagram", "get_comment_data", [], {});
        this.state.value=result
        this.state.comments=result_comments
        // this.state.likes=likes
        // this.state.dislike=dislikes
    }

    async onClickPopup() {
        var divs = document.getElementById("post_popup");
        var button_plus = document.getElementById("button_plus");

        if (divs.style.display === "none") {
            divs.style.display = "block";
            button_plus.style.display = "none";
        } else {
            divs.style.display = "none";
            button_plus.style.display = "block";
        }
    }
    async onClickLike(val){
        await this.orm.call("instagram", "get_like_data", [], {
            'val':val
        });
    }
    async onClickDislike(val){
        await this.orm.call("instagram", "get_dislike_data", [], {
            'val':val
        });
    }
    async onClickComment(val){
        var vals = val
        // await this.orm.call("instagram", "get_comment_data", [], {'val':val});
        var comment_div = document.getElementById("comments_session_" + vals);

        if (comment_div.style.display === "none") {
            comment_div.style.display = "block";
        } else {
            comment_div.style.display = "none";
        }
    }
}
Instagram.template = "instagram.Instagram";
actionRegistry.add("ig_tag", Instagram);
