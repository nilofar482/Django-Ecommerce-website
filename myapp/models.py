from django.db import models
from django.contrib.auth.models import User

# Create your models here.

class Category(models.Model):
    category_name = models.CharField(max_length=100) 

    def __str__(self):
        return self.category_name    
    
class Product(models.Model):
    category = models.ForeignKey(Category, on_delete=models.CASCADE,null=True)
    brandname = models.CharField(max_length=150) 
    image = models.ImageField(upload_to='loved')
    price = models.IntegerField(null=True)

    def __str__(self):
        return self.brandname    

class Cart(models.Model):
    user=models.OneToOneField(User,on_delete=models.CASCADE,null=True)

    def __str__(self):
        return str( self.user)

class Cart_item(models.Model):
    Cart_user=models.ForeignKey(Cart,on_delete=models.CASCADE,null=True)
    items=models.ForeignKey(Product,on_delete=models.CASCADE)       
    quantity = models.IntegerField(default=1) 
    total=models.IntegerField(null=True)

class Wishlist(models.Model):
    wish_user=models.ForeignKey(Cart,on_delete=models.CASCADE,null=True)
    wislist=models.ForeignKey(Cart_item,on_delete=models.CASCADE,null=True)   
    brand=models.CharField(max_length=100,null=True) 

class Order(models.Model):
    order_user=models.ForeignKey(Cart,on_delete=models.CASCADE,null=True)
    product_name = models.CharField(max_length=100,null=True)
    image=models.ForeignKey(Product,on_delete=models.CASCADE,null=True)
    price = models.IntegerField(null=True)
    quantity = models.IntegerField(null=True)
    total = models.IntegerField(null=True)
    name = models.CharField(max_length=40,null=True)
    phone = models.CharField(max_length=10,null=True)
    address = models.TextField(null=True)

class Profile(models.Model):
    user=models.OneToOneField(User,on_delete=models.CASCADE)
    address=models.TextField(null=True)
    birth=models.DateField(null=True)

    def __str__(self):
        return self.user.username


class Trending(models.Model):
    image=models.ImageField(upload_to='loved')
    brandname=models.CharField(max_length=45,null=True)







