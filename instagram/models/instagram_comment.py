from odoo import api, fields, models

class InstagramComment(models.Model):
    _name = 'instagram.comment'
    _description = 'Instagram Comments'

    parent_id = fields.Many2one('instagram.comment')
    comment = fields.Char()
    instagram_id = fields.Many2one('instagram')

