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
        return request.redirect('/odoo/action-164')

    @http.route('/instagram/comments', auth="public", type='http', csrf=False)
    def instagram_comment(self, **post):
        caption = post.get('comments')
        ig_id = post.get('ig_id')

        request.env['instagram.comment'].sudo().create({
            'comment': caption,
            'instagram_id': ig_id,
        })
        return request.redirect('/odoo/action-164')




