from django.shortcuts import render,redirect
from django.http import HttpResponse
from.models import *
from django.contrib import messages


# Create your views here.

def home(request):

    cart, created = Cart.objects.get_or_create(user=request.user)

    emp_list = []
    cart_items = Cart_item.objects.filter(Cart_user=cart)
    for i in cart_items:
        emp_list.append([i.items.image, i.items.brandname, i.items.price])
    count_product = len(emp_list)

    if request.method == 'POST':
        image_p = request.POST['imagepopup']
        brand = request.POST['brandpop']
        price = request.POST['pricepop']

        current_product = [image_p, brand]
        new_product = []

        for i in cart_items:
            new_product.append([i.items.image, i.items.brandname])

        if current_product not in new_product:

            products = Product.objects.all()
            for i in products:
                if i.brandname == brand and str(i.price) == str(price):
                    cartdetails = Cart_item()
                    cartdetails.Cart_user = cart
                    cartdetails.items = i
                    cartdetails.quantity = 1
                    cartdetails.save()
                    messages.success(request, "Item added to cart")
                    return redirect('/#loved1')
        else:
            messages.warning(request, 'already exist')
            return redirect('/#loved1')
    
    tote = Category.objects.get(category_name='Tote')
    tote_products = Product.objects.filter(category=tote)

    shoulder = Category.objects.get(category_name='shoulder')
    shoulder_products = Product.objects.filter(category=shoulder)

    mini = Category.objects.get(category_name='mini and micro')
    mini_products = Product.objects.filter(category=mini)

    latest = Category.objects.get(category_name='latest')
    latest_products = Product.objects.filter(category=latest)




    filter_products = Product.objects.all()
    filter_products2=Product.objects.all()

    if request.method == 'GET':
        category_result = request.GET.get('items')
        category_price= request.GET.get('prices')
        check_price=request.GET.get('pricecheck')
        check_cat=request.GET.get('catcheck')
        if category_result:
            filter_products = filter_products.filter(category__category_name__icontains=category_result)    
        if category_price:
            filter_products=filter_products.filter(price__lte=int(category_price))  
        if check_price:
            filter_products2=filter_products2.filter(price__lte=int(check_price)) 
        if check_cat:
            filter_products2=filter_products2.filter(category__category_name__icontains=check_cat)

    dict_pr = {
        'product': Product.objects.all(),
        'cartitem': cart_items, 
        'product_count': count_product,
        'tote': tote_products,
        'shoulder': shoulder_products,
        'mini': mini_products,
        'latest': latest_products,
        'filter_products':filter_products,
        'filter_products2':filter_products2,
        'category_result': category_result,
        'category_price': category_price,
        'check_price':check_price,
        'check_cat':check_cat
    }

    return render(request, 'home.html', dict_pr)


def cart(request):

    user_cart, created = Cart.objects.get_or_create(user=request.user)

    emp_list = []
    product_number = Cart_item.objects.filter(Cart_user=user_cart)
    for i in product_number:
        if i.total is None:
            i.total = i.items.price * i.quantity
            i.save()
        emp_list.append([i.items.image, i.items.brandname, i.items.price])
    count_product = len(emp_list)

    from functools import reduce
    total_count = []
    total_price = Cart_item.objects.filter(Cart_user=user_cart)
    for i in total_price:
        total_count.append(int(i.items.price) * i.quantity)

    def total(x, y):
        return x + y  
    if total_count:
        result_value = reduce(total, total_count)
    else:
        result_value=0    

  
    delivery_charge = 50
    sub_total = result_value + delivery_charge

    if request.method == 'POST':
        name = request.POST['name']
        number = request.POST['number']
        pincode = request.POST['pincode']
        locallity = request.POST['locality']
        address_line = request.POST['address']
        city = request.POST['city']
        state = request.POST['state']

        address = [address_line, locallity, city, state, pincode]
        address_new = str(address)

        details = Cart_item.objects.filter(Cart_user=user_cart)
        for i in details:
            order_details = Order()
            order_details.order_user=user_cart
            order_details.product_name = i.items.brandname
            order_details.price = i.items.price
            order_details.quantity = i.quantity
            order_details.total = i.total   
            order_details.image=i.items
            

            order_details.name = name
            order_details.phone = number
            order_details.address = address_new
            order_details.save()

        details.delete()
        messages.success(request, 'Order confirmed')
        return redirect(order) 

    cart_item = Cart_item.objects.filter(Cart_user=user_cart)


    dict_cart = {
        'cartdata': cart_item,
        'product_count': count_product,
        'total_value': result_value,
        'subtotal': sub_total,
        'user_cart': cart_item,
    }

    return render(request, 'cart.html', dict_cart)



def cart_delete(request,id):
    del_data=Cart_item.objects.get(pk=id)
    del_data.delete()
    return redirect(cart)



def increment(request,id):
    plus=Cart_item.objects.get(pk=id)
    if plus.quantity is None:
        plus.quantity = 1
    plus.quantity+=1
    plus.total=int(plus.quantity)*int(plus.items.price)       
    plus.save()
    return redirect(cart)

def decrement(request,id):
    minus=Cart_item.objects.get(pk=id)
    if minus.quantity>1:
        minus.quantity-=1
        minus.total=int(minus.quantity)*int(minus.items.price)
        minus.save()
    return redirect(cart)


def order(request):
    return render(request,'order.html')


def search(request):
    new_trend=Trending.objects.all()

    first = Product.objects.all()
    first=''

    if request.method == 'GET':
        search_inp = request.GET.get('search') 
        if search_inp:
            first = Product.objects.filter(brandname__icontains=search_inp)

    dict_search = {
        'result':first,
        'trending':new_trend,
        'search_inp':search_inp
    }
    return render(request, 'search.html', dict_search)

from django.contrib.auth.forms import UserCreationForm
from django.contrib import messages

def signup(request):
    if request.method=='POST':
        form=UserCreationForm(request.POST)
        if form.is_valid():
            form.save()
            username=form.cleaned_data.get('username')
            messages.success(request,f'account created for {username}!')
            return redirect(loginuser)
    else:
        form=UserCreationForm()    
        
    return render(request,'signup.html',{'form':form})

from django.contrib.auth.forms import AuthenticationForm
from django.contrib.auth import authenticate,login

def loginuser(request):
    if request.method=='POST':
        form=AuthenticationForm(request, data=request.POST)
        if form.is_valid():
            username=form.cleaned_data.get('username')
            password=form.cleaned_data.get('password')
            user=authenticate(username=username,password=password)
            if user is not None:
                login(request,user)
                return redirect('home')
    else:
        form=AuthenticationForm()        
    return render(request,'login.html',{'form':form})

def profile_form(request):
    if request.method=='POST':
        address=request.POST['address']
        birth=request.POST['birth']

        ob, created=Profile.objects.get_or_create(user=request.user)

        ob.address=address
        ob.birth=birth
        ob.save()

        return redirect('profile')

    return render(request,'profileform.html')

def profile(request):
    user_cart, created = Cart.objects.get_or_create(user=request.user)
    my_order = Order.objects.filter(order_user=user_cart)

    user_profile, created = Profile.objects.get_or_create(user=request.user)
    
    dict_profile={
        'my_order':my_order,
        'user_profile': user_profile,
    }

    return render(request, 'profile.html',dict_profile)


from django.contrib.auth import logout

def logout_user(request):
    login_user, created= Cart.objects.get_or_create(user=request.user)
    if login_user is not None:
        logout(request)
    return redirect(loginuser)

def cancel_order(request,id):
    cancel_item=Order.objects.get(pk=id)
    cancel_item.delete()

    return redirect(profile)


