"""Qo'qon API marshrutlari."""
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from . import views

router = DefaultRouter()
router.register(r'attractions', views.AttractionViewSet, basename='attraction')
router.register(r'hotels', views.HotelViewSet, basename='hotel')
router.register(r'events', views.EventViewSet, basename='event')
router.register(r'routes', views.TouristRouteViewSet, basename='route')
router.register(r'contact', views.ContactMessageViewSet, basename='contact')
router.register(r'bookings', views.BookingViewSet, basename='booking')

urlpatterns = [
    path('', include(router.urls)),
    path('stats/', views.stats_view, name='stats'),
]
