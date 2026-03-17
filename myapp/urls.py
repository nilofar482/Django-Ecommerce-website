from django.urls import path
from .import views

urlpatterns=[
    path('',views.loginuser,name='login'),
    path('home/',views.home,name='home'),
    path('cart/',views.cart,name='cart'),
    path('delete/<int:id>',views.cart_delete,name='delete'),
    path('increment/<int:id>/', views.increment, name='increment'),
    path('decrement/<int:id>/', views.decrement, name='decrement'),
    path('order/',views.order),
    path('search/', views.search, name='search'),
    path('signup/',views.signup,name='sign'),
    path('profile/',views.profile_form,name='profile_form'),
    path('profilee/',views.profile,name='profile'),
    path('logout/',views.logout_user,name='logout'),
    path('cancel/<int:id>',views.cancel_order,name='cancel')

]