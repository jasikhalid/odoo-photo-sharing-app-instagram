# -*- coding: utf-8 -*-
from odoo import fields, models, api
class Instagram(models.Model):
    _name = 'instagram'
    _description = 'Instagram'

    caption = fields.Char(string="Caption")
    img = fields.Binary()
    likes = fields.Integer()
    dislikes = fields.Integer()
    comments_ids = fields.One2many('instagram.comment', 'instagram_id', string="Comments")

    @api.model
    def get_tiles_data(self):
        docs = self.env['instagram'].search_read([], ['caption', 'likes', 'dislikes', 'comments_ids','img'])
        print(docs)
        return docs

    @api.model
    def get_comment_data(self):
        docs_comment = self.env['instagram.comment'].search_read([],['comment','parent_id','instagram_id'])
        return docs_comment

    @api.model
    def get_like_data(self,val):
        docs = self.env['instagram'].browse(val)
        docs.write({'likes': docs.likes + 1})
        self.env["bus.bus"]._sendone(
            "blog_like_channel",
            "notification",
            {
                "type": "like_update",
                "post_id": val,
                "like_count": self.likes,
            },
        )
        print("jkjkjkjkjkj")
        return True

    @api.model
    def get_dislike_data(self,val):
        docs = self.env['instagram'].browse(val)
        docs.write({'dislikes': docs.dislikes + 1})
        # self.env['bus.bus']._sendone(
        #     (self.env.cr.dbname, 'new', 'global'),
        #     self.env.uid,
        #     {
        #         'type': 'alert',
        #         'title': 'Alert',
        #         'message': 'Hello from the backend!'
        #     }
        # )
        return {
            'type': 'ir.actions.act_url',
            'url': '/instagram/live_data',
            'target': 'self',
        }

    # @api.model
    # def action_notify(self):
        # self.env['bus.bus']._sendone(
        #     (self.env.cr.dbname, 'new', 'global'),
        #     self.env.uid,
        #     {
        #         'type': 'alert',
        #         'title': 'Alert',
        #         'message': 'Hello from the backend!'
        #     }
        # )
