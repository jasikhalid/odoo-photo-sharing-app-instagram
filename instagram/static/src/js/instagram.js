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
        // this.busService = this.env.services.bus_service
        // this.onClickLike(val)
        // this.onClickDislike(val)
        this._fetch_data();
        this.state = useState({
            value: "",
            comments: "",
            likes: this.props.likeCount,
            dislikes: "",
            data : [],
        });
        this.busService = useService("bus_service");
        console.log("busservice",this.busService)
        this.busService.addChannel("blog_like_channel");
        console.log("Channel added");
        this.busService.addEventListener("notification", ({ detail }) => {
            console.log("Hello world!")
            console.log("Event details",detail)
            for (const { payload } of detail) {
                console.log(payload)
                if (
                    payload.type === "like_update" &&
                    payload.post_id === this.props.postId
                ) {
                    this.state.likes = payload.like_count;
                }
            }
            console.log("LIKES :",this.props.likeCount)
        });
      }
        // const bus_service = this.env.services.bus_service;
        // const notification = this.env.services.notification;
        //
        // const channel = JSON.stringify(["new", "global"]);
        // bus_service.addChannel(channel);
        //
        // console.log('bus',bus_service,'noti',notification,'channel',channel)
        //
        //  onMounted(() => {
        //      bus_service.addEventListener("connect", () => this.onClickLike(), { once: true });
        //  });
    //     var bus = require('bus.bus').bus;
    //     bus.trigger('my_channel', {
    //     message: 'Hello, world!'
    // });
    //     console.log(bus)
        // You can add your state, hooks, or services here
    // }

    async _fetch_data() {
        let result = await this.orm.call("instagram", "get_tiles_data", [], {});
        let result_comments = await this.orm.call("instagram", "get_comment_data", [], {});
        // let result_likes = await this.orm.call("instagram", "get_all_like_data", [], {});
        // console.log("likes::::",result_likes)
        // let result_dislikes = await this.orm.call("instagram", "get_all_dislike_data", [], {});
        this.state.value=result
        this.state.comments=result_comments
        // this.state.likes=result_likes
        // console.log(this.state.likes)
        // this.state.dislikes=result_dislikes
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
        this._fetch_data()
    }
    async onClickDislike(val){
        await this.orm.call("instagram", "get_dislike_data", [], {
            'val':val
        });
        this._fetch_data()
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
    onClickCommentComment(val){
        var vals = val
        var div = document.getElementById("comment_button_" + vals)
        var divs = document.getElementById("comment_box_" + vals)
        // var comment_input = document.getElementById("comment_input_" + vals)
        if (div.style.display === "none") {
            div.style.display = "block";
            divs.style.display = "none";
            // comment_input.type = "text";
        } else {
            div.style.display = "none";
            divs.style.display = "block";
            // comment_input.type = "hidden";
        }

    }
}
Instagram.template = "instagram.Instagram";
actionRegistry.add("ig_tag", Instagram);
