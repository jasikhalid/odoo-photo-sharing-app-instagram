# -*- coding: utf-8 -*-
{
    'name': 'Instagram',
    'version': '1.0',
    'description': "Instagram inspo photo sharing app",
    'application': True,
    'depends': ['base', 'web','bus'],
    'installable': True,
    'data': [
        'security/ir.model.access.csv',
        'views/instagram_menu.xml',
    ],
    'assets': {
        'web.assets_backend': [
            'instagram/static/src/js/instagram.js',
            # 'instagram/static/src/js/instagram_post_popup.js',
            'instagram/static/src/xml/instagram.xml',
            # 'instagram/static/src/xml/instagram_post_template.xml',
        ],
    },

}
