from django.contrib import admin
from.models import *

# Register your models here.
class Orders(admin.ModelAdmin):
    list_display=('order_user','product_name','price','quantity','total','name','phone','address')
admin.site.register(Product)
admin.site.register(Category)
admin.site.register(Cart)
admin.site.register(Cart_item)
admin.site.register(Order,Orders)
admin.site.register(Profile)
admin.site.register(Trending)
admin.site.register(Wishlist)


