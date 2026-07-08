# -*- coding: utf-8 -*-
from odoo import http
from odoo.http import request
import base64

class MainController(http.Controller):
    @http.route('/instagram/post', auth="public", type='http', csrf=False)
    def instagram_post(self, **post):
        caption = post.get('caption')
        file = post.get('img')
        img_attachment = file.read()
        request.env['instagram'].sudo().create({
            'caption': caption,
            'img':base64.b64encode(img_attachment),
        })
        # request.env['bus.bus']._sendone(
        #     (self.env.cr.dbname, 'new', 'global'),
        #     self.env.uid,
        #     {
        #         'type': 'alert',
        #         'title': 'Alert',
        #         'message': 'Hello from the backend!'
        #     }
        # )
        return request.redirect('/odoo/action-164')

    @http.route('/instagram/comments', auth="public", type='http', csrf=False)
    def instagram_comment(self, **post):
        # print('uid',request.env.uid)
        caption = post.get('comments')
        # comment_id = post.get('comment_id')

        ig_id = post.get('ig_id')
        parent_id = post.get('parent_id')
        caption_comment = post.get('caption_comment')
        print("ig_id", ig_id, "parent_id", parent_id, "caption", caption,"caption_comment", caption_comment)

        if caption == "":
            print("hello")
            request.env['instagram.comment'].sudo().create({
                'comment': caption_comment,
                'instagram_id': ig_id,
                'parent_id': parent_id,
            })
        else:
            print("hehehe")
            request.env['instagram.comment'].sudo().create({
                'comment': caption,
                'instagram_id': ig_id,
            })
        return request.redirect('/odoo/action-164')

    @http.route('/instagram/live_data', type='json', auth='user')
    def live_data(self, **kw):
        # Simulate live data
        live_data = {'id': 1, 'name': 'Live Data from Backend'}
        # Send the live data to the frontend using the bus service
        channel = "your_channel"
        message = {
            "data": live_data,
            "channel": channel
        }
        request.env["bus.bus"]._sendone(channel, "notification", message)
        return {'result': 'Live data sent successfully'}




